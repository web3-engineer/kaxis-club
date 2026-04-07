const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'src', 'data', 'terms');
const files = fs.readdirSync(dir);
let allTerms = [];
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf-8'));
  allTerms.push(...data);
}

const termIds = new Set(allTerms.map(t => t.id));
let broken = [];
let protocolTerms = [];
let termWithRelated = 0;
let totalRelated = 0;

for (const t of allTerms) {
  if (t.related && t.related.length > 0) {
    termWithRelated++;
    totalRelated += t.related.length;
    for (const r of t.related) {
      if (!termIds.has(r)) {
        broken.push({ term: t.id, brokenRef: r });
      }
    }
  }
  // Identify protocol/project terms
  const def = (t.definition || '').toLowerCase();
  if (['defi','solana-ecosystem','token-ecosystem','infrastructure','dev-tools'].includes(t.category)) {
    if (def.includes('protocol') || def.includes('platform') || def.includes('exchange') || 
        def.includes('dex') || def.includes('amm') || def.includes('built on') || 
        def.includes('solana-based') || def.includes('marketplace') || def.includes('wallet') ||
        def.includes('app') || def.includes('network')) {
      protocolTerms.push({ id: t.id, term: t.term, cat: t.category });
    }
  }
}

console.log('=== GLOSSARY AUDIT ===');
console.log('Total terms:', allTerms.length);
console.log('Terms with related refs:', termWithRelated);
console.log('Total related links:', totalRelated);
console.log('');
console.log('=== BROKEN RELATED REFS ===');
if (broken.length > 0) {
  for (const b of broken) {
    console.log(`  ${b.term} -> ${b.brokenRef} (NOT FOUND)`);
  }
} else {
  console.log('  None! All related references are valid.');
}
console.log('Total broken:', broken.length);
console.log('');
console.log('=== PROTOCOL/PROJECT TERMS (sample) ===');
for (const p of protocolTerms.slice(0, 30)) {
  console.log(`  [${p.cat}] ${p.id}: ${p.term}`);
}
console.log('Total protocol-like terms:', protocolTerms.length);
