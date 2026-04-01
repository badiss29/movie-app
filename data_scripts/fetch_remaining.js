// Fetch posters for remaining broken titles
const broken = [
  { id: 17, queries: ["Succession TV series", "Succession HBO"] },
  { id: 18, queries: ["The Boys TV series Amazon", "The Boys Amazon Prime"] },
  { id: 19, queries: ["The Office US TV series", "The Office Steve Carell"] },
  { id: 24, queries: ["Severance Apple TV", "Severance TV series"] },
  { id: 26, queries: ["Fullmetal Alchemist Brotherhood anime"] },
];

async function searchItunes(query) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=tvShow&limit=5`;
  try {
    const r = await fetch(url);
    const text = await r.text();
    const data = JSON.parse(text);
    if (data.results) {
      for (const result of data.results) {
        if (result.artworkUrl100) {
          return result.artworkUrl100.replace('100x100bb', '600x600bb');
        }
      }
    }
  } catch(e) {}
  return null;
}

async function searchItunesMovie(query) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=movie&limit=5`;
  try {
    const r = await fetch(url);
    const text = await r.text();
    const data = JSON.parse(text);
    if (data.results) {
      for (const result of data.results) {
        if (result.artworkUrl100) {
          return result.artworkUrl100.replace('100x100bb', '600x600bb');
        }
      }
    }
  } catch(e) {}
  return null;
}

async function run() {
  const results = {};
  for (const item of broken) {
    let found = null;
    for (const q of item.queries) {
      console.log(`  Trying: ${q}`);
      found = await searchItunes(q);
      if (found) break;
      found = await searchItunesMovie(q);
      if (found) break;
      await new Promise(r => setTimeout(r, 500));
    }
    results[item.id] = found;
    console.log(`ID ${item.id}: ${found ? 'FOUND' : 'NOT FOUND'}`);
  }
  
  const fs = await import('fs');
  fs.writeFileSync('remaining_posters.json', JSON.stringify(results, null, 2));
}

run();
