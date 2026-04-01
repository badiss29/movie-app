// Test all poster URLs and report which are broken
import fs from 'fs';

const content = fs.readFileSync('./src/lib/mockData.js', 'utf8');

// Extract all poster URLs with their titles
const entries = [];
const lines = content.split('\n');
let currentTitle = '';
let currentId = '';

for (const line of lines) {
  const titleMatch = line.match(/title:\s*"([^"]+)"/);
  if (titleMatch) currentTitle = titleMatch[1];
  
  const idMatch = line.match(/id:\s*(\d+)/);
  if (idMatch) currentId = idMatch[1];
  
  const posterMatch = line.match(/posterPath:\s*"([^"]+)"/);
  if (posterMatch) {
    entries.push({ id: currentId, title: currentTitle, url: posterMatch[1] });
  }
}

async function check() {
  const broken = [];
  const working = [];
  
  for (const entry of entries) {
    try {
      const r = await fetch(entry.url, { method: 'HEAD', redirect: 'follow' });
      if (r.ok) {
        working.push(entry);
        console.log(`✓ ${entry.id}. ${entry.title}`);
      } else {
        broken.push(entry);
        console.log(`✗ ${entry.id}. ${entry.title} (${r.status})`);
      }
    } catch(e) {
      broken.push(entry);
      console.log(`✗ ${entry.id}. ${entry.title} (${e.message})`);
    }
  }
  
  console.log(`\nWorking: ${working.length}/${entries.length}`);
  console.log(`Broken: ${broken.length}/${entries.length}`);
  
  if (broken.length > 0) {
    console.log('\nBroken titles:');
    broken.forEach(b => console.log(`  - ID ${b.id}: ${b.title}`));
  }
  
  fs.writeFileSync('broken_ids.json', JSON.stringify(broken.map(b => ({ id: b.id, title: b.title })), null, 2));
}

check();
