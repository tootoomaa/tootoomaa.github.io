// 한눈엔(YenGlance) 환율 캐시 만들기.
// 한국수출입은행 Open API(AP01, 현재환율)에서 JPY(100) 매매기준율을 받아 apps/YenGlance/rate.json 에 쓴다.
// 앱은 이 파일만 읽는다. 인증키는 GitHub Actions 비밀값 KOREAEXIM_AUTHKEY 에만 둔다.
// 원본 설명: YenGlance 저장소 docs/plan/12-환율-연동.md
//
// 실행: KOREAEXIM_AUTHKEY=... node .github/scripts/yenglance-rate.mjs
//       (DRY_RUN=1 이면 파일을 쓰지 않고 결과만 출력)
import {readFile, writeFile, mkdir} from 'node:fs/promises';

const API = 'https://oapi.koreaexim.go.kr/site/program/financial/exchangeJSON';
const OUT = 'apps/YenGlance/rate.json';
const SOURCE = '한국수출입은행';
const LOOKBACK_DAYS = 7; // 주말·공휴일·11시 전에는 빈 목록이라 지난 영업일까지 거슬러 올라간다

const key = process.env.KOREAEXIM_AUTHKEY;
if (!key) {
  console.error('KOREAEXIM_AUTHKEY 가 없습니다 (저장소 Settings > Secrets and variables > Actions)');
  process.exit(1);
}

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

let found = null;
for (let i = 0; i < LOOKBACK_DAYS && !found; i++) {
  const {ymd, iso} = kstDate(i);
  const rate = await fetchDay(ymd);
  if (rate) found = {wonPer100Yen: rate, date: iso};
}
if (!found) throw new Error(`최근 ${LOOKBACK_DAYS}일 동안 고시된 환율이 없습니다`);

let prev = null;
try {
  prev = JSON.parse(await readFile(OUT, 'utf8'));
} catch {
  // 처음 만드는 경우
}
// 값이 그대로면 파일을 건드리지 않는다 (커밋·배포를 줄이고, 앱의 "기준 시각"을 실제 고시를 받은 때로 유지)
if (prev && prev.wonPer100Yen === found.wonPer100Yen && prev.date === found.date) {
  console.log(`변경 없음: ${found.date} 100엔 = ${found.wonPer100Yen}원`);
  process.exit(0);
}

const out = {...found, source: SOURCE, fetchedAt: Date.now()};
console.log(`새 환율: ${out.date} 100엔 = ${out.wonPer100Yen}원`);
if (process.env.DRY_RUN) process.exit(0);
await mkdir('apps/YenGlance', {recursive: true});
await writeFile(OUT, JSON.stringify(out, null, 2) + '\n');
