// 한눈엔(YenGlance) 1.0.x 환율 표 만들기 → apps/YenGlance/rates.json (docs/plan/23-1.0.x-전세계-확장.md 4장)
// 1. 유럽중앙은행(ECB) 기준환율(유로 기준 일일 XML, 키 없음) → 엔 기준으로 교차 계산
// 2. ECB에 없는 통화만 fawazahmed0 exchange-api(CC0, jsDelivr → 실패 시 pages.dev)로 채움
// 결과: {date, perYen: {KRW: 8.19, USD: 0.0064, ...}, extra: [보충 통화], fetchedAt}
// 1.0.0 앱이 읽는 rate.json(수출입은행 100엔당 원)은 따로 yenglance-rate.mjs 가 계속 만든다.
//
// 실행: node .github/scripts/yenglance-rates.mjs   (DRY_RUN=1 이면 출력만, OUT=경로 로 저장 위치 변경)
import {readFile, writeFile, mkdir, appendFile} from 'node:fs/promises';
import {dirname} from 'node:path';

const ECB_URL = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml';
const EXTRA_URLS = [
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/jpy.min.json',
  'https://latest.currency-api.pages.dev/v1/currencies/jpy.min.json',
];
const OUT = process.env.OUT || 'apps/YenGlance/rates.json';

/** 유효숫자 6자리 */
const sig = n => Number(n.toPrecision(6));

async function fromEcb() {
  const res = await fetch(ECB_URL);
  if (!res.ok) throw new Error(`ECB HTTP ${res.status}`);
  const xml = await res.text();
  const date = xml.match(/time=['"](\d{4}-\d{2}-\d{2})['"]/)?.[1];
  const eur = {};
  for (const m of xml.matchAll(/currency=['"]([A-Z]{3})['"]\s+rate=['"]([\d.]+)['"]/g)) eur[m[1]] = Number(m[2]);
  if (!date || !(eur.JPY > 0) || Object.keys(eur).length < 20) throw new Error('ECB 응답 형식 오류');
  const perYen = {EUR: sig(1 / eur.JPY)};
  for (const [code, r] of Object.entries(eur)) if (code !== 'JPY' && r > 0) perYen[code] = sig(r / eur.JPY);
  return {date, perYen};
}

async function fromExtra() {
  let lastErr;
  for (const url of EXTRA_URLS) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const j = await res.json();
      if (!j?.jpy || typeof j.jpy !== 'object') throw new Error('형식 오류');
      return j;
    } catch (e) {
      lastErr = e;
    }
  }
  throw new Error(`exchange-api 실패: ${lastErr?.message}`);
}

// ISO 4217 통화만 (가상화폐·금속 제외는 앱이 현행 통화 목록으로 한 번 더 거른다)
const iso = new Set(Intl.supportedValuesOf('currency'));
const ecb = await fromEcb();
const perYen = {...ecb.perYen};
const extra = [];
let warn = null;
try {
  const ex = await fromExtra();
  for (const [k, v] of Object.entries(ex.jpy)) {
    const code = k.toUpperCase();
    if (code === 'JPY' || code in perYen || !iso.has(code) || !(Number(v) > 0)) continue;
    perYen[code] = sig(Number(v));
    extra.push(code);
  }
} catch (e) {
  // 보충 출처가 죽어도 ECB 통화만으로 계속 (지난 파일의 보충 통화는 유지)
  warn = e.message;
  console.warn(warn);
  try {
    const prev = JSON.parse(await readFile(OUT, 'utf8'));
    for (const code of prev.extra ?? []) {
      if (!(code in perYen) && prev.perYen?.[code] > 0) {
        perYen[code] = prev.perYen[code];
        extra.push(code);
      }
    }
  } catch {
    // 처음
  }
}
if (warn && process.env.GITHUB_OUTPUT) {
  await appendFile(process.env.GITHUB_OUTPUT, `warn=${warn.replace(/\s+/g, ' ').slice(0, 300)}\n`);
}

const sorted = Object.fromEntries(Object.entries(perYen).sort(([a], [b]) => a.localeCompare(b)));
extra.sort();
let prev = null;
try {
  prev = JSON.parse(await readFile(OUT, 'utf8'));
} catch {
  // 처음
}
if (prev && prev.date === ecb.date && JSON.stringify(prev.perYen) === JSON.stringify(sorted)) {
  console.log(`변경 없음: ${ecb.date}, ${Object.keys(sorted).length}개 통화`);
  process.exit(0);
}
const out = {date: ecb.date, perYen: sorted, extra, fetchedAt: Date.now()};
console.log(`새 환율 표: ${out.date}, ECB ${Object.keys(ecb.perYen).length}개 + 보충 ${extra.length}개, 100엔 = ${sig(sorted.KRW * 100)}원`);
if (process.env.DRY_RUN) process.exit(0);
await mkdir(dirname(OUT), {recursive: true});
await writeFile(OUT, JSON.stringify(out) + '\n');
