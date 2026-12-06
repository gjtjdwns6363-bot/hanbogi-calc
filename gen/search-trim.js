// 2026-12-06 애드센스 재심사 대비: 계산기 본 페이지(/x/ 한 단계)만 검색에 남긴다.
// 두 단계 이상(/car/<차종>/, /salary/<연봉>/, /x/list/ 등) 생성 페이지는 noindex,follow + sitemap.xml에서 제외.
// 페이지는 그대로 열리고 링크도 유지된다. 어떤 gen/*.js를 돌린 뒤에도 마지막에 `node gen/search-trim.js`.
// 되돌리기: 이 스크립트를 안 돌리고 gen/*.js를 다시 실행하면 원래대로.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), META = '<meta name="robots" content="noindex,follow">';
let n = 0;
for (const d of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (!d.isDirectory() || d.name.startsWith('.') || ['gen', 'node_modules'].includes(d.name)) continue;
  (function walk(dir, depth) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p, depth + 1);
      else if (depth >= 2 && e.name.endsWith('.html')) {
        const h = fs.readFileSync(p, 'utf8');
        if (h.includes('name="robots"')) continue;
        fs.writeFileSync(p, h.replace('</head>', META + '\n</head>')); n++;
      }
    }
  })(path.join(ROOT, d.name), 1);
}
const sm = path.join(ROOT, 'sitemap.xml');
const kept = fs.readFileSync(sm, 'utf8').split('\n').filter((l) => {
  const m = l.match(/<loc>https:\/\/calc\.hanbogi\.com(\/[^<]*)<\/loc>/);
  return !m || m[1].split('/').filter(Boolean).length <= 1;
});
fs.writeFileSync(sm, kept.join('\n'));
console.log(`noindex 추가 ${n}쪽 · sitemap ${kept.filter((l) => l.includes('<loc>')).length}개`);
