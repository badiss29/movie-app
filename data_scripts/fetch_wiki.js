// Fetch real poster images from Wikipedia for each broken title
const broken = [
  { id: 2, query: "Spider-Man: Across the Spider-Verse" },
  { id: 3, query: "Oppenheimer (film)" },
  { id: 4, query: "The Batman (film)" },
  { id: 7, query: "The Matrix" },
  { id: 12, query: "Top Gun: Maverick" },
  { id: 17, query: "Succession (TV series)" },
  { id: 18, query: "The Boys (TV series)" },
  { id: 19, query: "The Office (American TV series)" },
  { id: 20, query: "True Detective" },
  { id: 21, query: "Better Call Saul" },
  { id: 22, query: "The Sopranos" },
  { id: 23, query: "Chernobyl (miniseries)" },
  { id: 24, query: "Severance (TV series)" },
  { id: 25, query: "Attack on Titan" },
  { id: 26, query: "Fullmetal Alchemist: Brotherhood" },
  { id: 27, query: "Death Note" },
  { id: 28, query: "Jujutsu Kaisen" },
  { id: 32, query: "My Hero Academia" },
  { id: 33, query: "Spy × Family" },
  { id: 34, query: "Hunter × Hunter (2011 TV series)" },
  { id: 36, query: "Cyberpunk: Edgerunners" },
];

async function getWikiImage(title) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
  try {
    const r = await fetch(url);
    const data = await r.json();
    if (data.thumbnail && data.thumbnail.source) {
      // Get high res version by modifying the width
      let src = data.originalimage ? data.originalimage.source : data.thumbnail.source;
      return src;
    }
  } catch(e) {
    console.error(`  Wiki failed for "${title}":`, e.message);
  }
  return null;
}

async function run() {
  const results = {};
  for (const item of broken) {
    console.log(`Fetching: ${item.query}`);
    const img = await getWikiImage(item.query);
    results[item.id] = img;
    console.log(`  -> ${img ? 'FOUND' : 'NOT FOUND'}`);
    await new Promise(r => setTimeout(r, 200));
  }
  
  const fs = await import('fs');
  fs.writeFileSync('wiki_posters.json', JSON.stringify(results, null, 2));
  console.log('\nDone!');
  console.log(`Found: ${Object.values(results).filter(v => v).length}/${broken.length}`);
}

run();
