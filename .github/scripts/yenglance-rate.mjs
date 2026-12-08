// 한눈엔(YenGlance) 환율 캐시 만들기.
// 1순위: 한국수출입은행 Open API(AP01, 현재환율)의 JPY(100) 매매기준율.
// 2순위: 수출입은행이 실패하면(일일 호출 한도 1,000회 초과·인증 오류·장애) Frankfurter API 의
//        유럽중앙은행(ECB) 기준환율 JPY→KRW (키 없음, https://frankfurter.dev, 상업 이용 가능).
// 결과는 apps/YenGlance/rate.json 에 쓰고, source 에 출처를 적는다. 앱은 이 파일만 읽는다.
// 인증키는 GitHub Actions 비밀값 KOREAEXIM_AUTHKEY 에만 둔다.
// 원본 설명: YenGlance 저장소 docs/plan/13-환율-연동.md
//
// 실행: KOREAEXIM_AUTHKEY=... node .github/scripts/yenglance-rate.mjs
//       (DRY_RUN=1 이면 파일을 쓰지 않고 결과만 출력, FORCE_FALLBACK=1 이면 2순위만 시험)
import {readFile, writeFile, mkdir, appendFile} from 'node:fs/promises';

const API = 'https://oapi.koreaexim.go.kr/site/program/financial/exchangeJSON';
const FALLBACK_API = 'https://api.frankfurter.dev/v2/rates?base=JPY&quotes=KRW&providers=ECB';
const OUT = 'apps/YenGlance/rate.json';
const SOURCE = '한국수출입은행';
const FALLBACK_SOURCE = '유럽중앙은행(ECB)';
const LOOKBACK_DAYS = 7; // 주말·공휴일·11시 전에는 빈 목록이라 지난 영업일까지 거슬러 올라간다

const key = process.env.KOREAEXIM_AUTHKEY;

/** 한국 시간 기준 n일 전 날짜 {ymd: 'YYYYMMDD', iso: 'YYYY-MM-DD'} */
function kstDate(daysAgo) {
  const d = new Date(Date.now() + 9 * 3600 * 1000 - daysAgo * 86400 * 1000);
  const iso = d.toISOString().slice(0, 10);
  return {ymd: iso.replaceAll('-', ''), iso};
}

async function fetchDay(ymd) {
  const url = `${API}?authkey=${encodeURIComponent(key)}&searchdate=${ymd}&data=AP01`;
  const res = await fetch(url, {headers: {Accept: 'application/json'}, redirect: 'follow'});
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const list = await res.json();
  if (!Array.isArray(list)) throw new Error('응답 형식이 배열이 아닙니다');
  if (list.length === 0) return null; // 그날 고시 없음
  const result = Number(list[0].result);
  // 1 성공, 2 데이터코드 오류, 3 인증코드 오류, 4 일일 제한 횟수 마감
  if (result !== 1) throw new Error(`수출입은행 result=${result}`);
  const jpy = list.find(r => r.cur_unit === 'JPY(100)');
  if (!jpy) throw new Error('JPY(100) 항목이 없습니다');
  const rate = Number(String(jpy.deal_bas_r).replaceAll(',', ''));
  if (!Number.isFinite(rate) || rate <= 0) throw new Error(`매매기준율 형식 오류: ${jpy.deal_bas_r}`);
  return rate;
}

async function fromKoreaExim() {
  if (!key) throw new Error('KOREAEXIM_AUTHKEY 가 없습니다 (저장소 Settings > Secrets and variables > Actions)');
  if (process.env.FORCE_FALLBACK) throw new Error('FORCE_FALLBACK');
  for (let i = 0; i < LOOKBACK_DAYS; i++) {
    const {ymd, iso} = kstDate(i);
    const rate = await fetchDay(ymd);
    if (rate) return {wonPer100Yen: rate, date: iso, source: SOURCE};
  }
  throw new Error(`최근 ${LOOKBACK_DAYS}일 동안 고시된 환율이 없습니다`);
}

/** 2순위: ECB 기준환율 (1엔당 원 → 100엔당 원, 소수 둘째 자리) */
async function fromEcb() {
  const res = await fetch(FALLBACK_API, {headers: {Accept: 'application/json'}});
  if (!res.ok) throw new Error(`Frankfurter HTTP ${res.status}`);
  const list = await res.json();
  const row = Array.isArray(list) ? list.find(r => r.base === 'JPY' && r.quote === 'KRW') : null;
  const rate = Number(row?.rate);
  if (!row || !Number.isFinite(rate) || rate <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(row.date)) {
    throw new Error(`Frankfurter 응답 형식 오류: ${JSON.stringify(list).slice(0, 200)}`);
  }
  return {wonPer100Yen: Math.round(rate * 10000) / 100, date: row.date, source: FALLBACK_SOURCE};
}

let found;
let fallback = false;
try {
  found = await fromKoreaExim();
} catch (e) {
  // 오류 문구에 인증키가 섞이지 않게 가린다 (로그·알림 메일로 나감)
  const reason = key ? String(e.message).replaceAll(key, '***') : String(e.message);
  console.warn(`수출입은행 실패 → ${FALLBACK_SOURCE} 로 넘어감: ${reason}`);
  // 워크플로가 알림 메일을 보내도록 알린다
  if (process.env.GITHUB_OUTPUT) {
    await appendFile(process.env.GITHUB_OUTPUT, `fallback=true\nreason=${reason.replace(/\s+/g, ' ').slice(0, 300)}\n`);
  }
  found = await fromEcb();
  fallback = true;
}

let prev = null;
try {
  prev = JSON.parse(await readFile(OUT, 'utf8'));
} catch {
  // 처음 만드는 경우
}
// 값이 그대로면 파일을 건드리지 않는다 (커밋·배포를 줄인다)
if (prev && prev.wonPer100Yen === found.wonPer100Yen && prev.date === found.date && prev.source === found.source) {
  console.log(`변경 없음: ${found.date} 100엔 = ${found.wonPer100Yen}원 (${found.source})`);
  process.exit(0);
}
// 예비 출처는 지금 파일보다 새 날짜일 때만 쓴다 (같은 날이면 수출입은행 고시를 그대로 둔다)
if (fallback && prev && typeof prev.date === 'string' && prev.date >= found.date) {
  console.log(`예비 출처 ${found.date} 가 지금 파일(${prev.date}, ${prev.source})보다 새롭지 않아 그대로 둔다`);
  process.exit(0);
}

const out = {...found, fetchedAt: Date.now()};
console.log(`새 환율: ${out.date} 100엔 = ${out.wonPer100Yen}원 (${out.source})`);
if (process.env.DRY_RUN) process.exit(0);
await mkdir('apps/YenGlance', {recursive: true});
await writeFile(OUT, JSON.stringify(out, null, 2) + '\n');
