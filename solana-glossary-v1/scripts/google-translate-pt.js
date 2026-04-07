/**
 * Generates the complete pt.json with Portuguese translations.
 * 
 * This script creates a Node.js module that uses the Google Translate
 * API (free tier) to translate all definitions from English to Portuguese.
 * 
 * Alternative: Uses the built-in translate approach via fetch.
 * 
 * Run: node scripts/google-translate-pt.js
 */

const fs = require('fs');
const path = require('path');

const termsDir = path.join(__dirname, '..', 'src', 'data', 'terms');
const ptPath = path.join(__dirname, '..', 'src', 'data', 'i18n', 'pt.json');

// Load all terms
const files = fs.readdirSync(termsDir).filter(f => f.endsWith('.json'));
const allTerms = [];
for (const f of files) {
  allTerms.push(...JSON.parse(fs.readFileSync(path.join(termsDir, f), 'utf-8')));
}

// Google Translate API (free, unofficial)
async function translateText(text, from = 'en', to = 'pt') {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    // The response is a nested array where [0] contains translation segments
    return data[0].map(seg => seg[0]).join('');
  } catch (err) {
    console.error(`  ⚠️ Translation failed for text: ${text.slice(0, 50)}...`);
    return text; // Return original on failure
  }
}

// Process in batches with delay to avoid rate limiting
async function translateBatch(terms, batchSize = 5, delayMs = 200) {
  const results = {};
  
  for (let i = 0; i < terms.length; i += batchSize) {
    const batch = terms.slice(i, i + batchSize);
    
    const promises = batch.map(async (t) => {
      const translated = await translateText(t.definition);
      return { id: t.id, term: t.term, definition: translated };
    });
    
    const translations = await Promise.all(promises);
    for (const tr of translations) {
      results[tr.id] = { term: tr.term, definition: tr.definition };
    }
    
    // Progress
    const done = Math.min(i + batchSize, terms.length);
    process.stdout.write(`\r  Progress: ${done}/${terms.length} (${Math.round(done/terms.length*100)}%)`);
    
    // Rate limit delay
    if (i + batchSize < terms.length) {
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
  
  console.log('');
  return results;
}

async function main() {
  console.log(`🌐 Translating ${allTerms.length} definitions to Portuguese...`);
  console.log('Using Google Translate API (free tier)\n');
  
  // Process by category for better tracking
  const finalPt = {};
  
  for (const f of files) {
    const terms = JSON.parse(fs.readFileSync(path.join(termsDir, f), 'utf-8'));
    const cat = f.replace('.json', '');
    console.log(`📂 ${cat} (${terms.length} terms)`);
    
    const translations = await translateBatch(terms, 5, 300);
    Object.assign(finalPt, translations);
  }
  
  // Write final pt.json
  fs.writeFileSync(ptPath, JSON.stringify(finalPt, null, 2));
  
  // Verify
  let ptCount = 0;
  for (const entry of Object.values(finalPt)) {
    if (/[àáâãçèéêìíòóôõùúû]/i.test(entry.definition)) ptCount++;
  }
  
  console.log(`\n✅ Done!`);
  console.log(`Total: ${Object.keys(finalPt).length} terms`);
  console.log(`With Portuguese: ${ptCount}`);
  console.log(`Written to: ${ptPath}`);
  
  // Show samples
  console.log('\n=== Samples ===');
  ['proof-of-history', 'pda', 'amm', 'swap', 'nft'].forEach(id => {
    if (finalPt[id]) {
      console.log(`\n[${id}]`);
      console.log(finalPt[id].definition.slice(0, 200) + '...');
    }
  });
}

main().catch(console.error);
