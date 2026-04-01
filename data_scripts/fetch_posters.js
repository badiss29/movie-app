// Script to fetch real poster URLs from iTunes Search API
// for all titles in our catalog

const titles = [
  { id: 1, type: "movie", search: "Dune Part Two 2024" },
  { id: 2, type: "movie", search: "Spider-Man Across the Spider-Verse" },
  { id: 3, type: "movie", search: "Oppenheimer 2023" },
  { id: 4, type: "movie", search: "The Batman 2022" },
  { id: 5, type: "movie", search: "Interstellar" },
  { id: 6, type: "movie", search: "Blade Runner 2049" },
  { id: 7, type: "movie", search: "The Matrix" },
  { id: 8, type: "movie", search: "Inception" },
  { id: 9, type: "movie", search: "The Dark Knight" },
  { id: 10, type: "movie", search: "Avengers Endgame" },
  { id: 11, type: "movie", search: "Parasite 2019" },
  { id: 12, type: "movie", search: "Top Gun Maverick" },
  { id: 13, type: "tv", search: "Breaking Bad" },
  { id: 14, type: "tv", search: "Game of Thrones" },
  { id: 15, type: "tv", search: "Stranger Things" },
  { id: 16, type: "tv", search: "The Last of Us" },
  { id: 17, type: "tv", search: "Succession" },
  { id: 18, type: "tv", search: "The Boys" },
  { id: 19, type: "tv", search: "The Office" },
  { id: 20, type: "tv", search: "True Detective" },
  { id: 21, type: "tv", search: "Better Call Saul" },
  { id: 22, type: "tv", search: "The Sopranos" },
  { id: 23, type: "tv", search: "Chernobyl" },
  { id: 24, type: "tv", search: "Severance" },
  { id: 25, type: "anime", search: "Attack on Titan" },
  { id: 26, type: "anime", search: "Fullmetal Alchemist Brotherhood" },
  { id: 27, type: "anime", search: "Death Note" },
  { id: 28, type: "anime", search: "Jujutsu Kaisen" },
  { id: 29, type: "anime", search: "Demon Slayer Kimetsu no Yaiba" },
  { id: 30, type: "anime", search: "Naruto Shippuden" },
  { id: 31, type: "anime", search: "One Piece" },
  { id: 32, type: "anime", search: "My Hero Academia" },
  { id: 33, type: "anime", search: "Spy x Family" },
  { id: 34, type: "anime", search: "Hunter x Hunter" },
  { id: 35, type: "anime", search: "Bleach" },
  { id: 36, type: "anime", search: "Cyberpunk Edgerunners" },
];

async function fetchItunesArt(searchTerm, mediaType) {
  const entity = mediaType === 'movie' ? 'movie' : 'tvShow';
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&entity=${entity}&limit=3`;
  try {
    const r = await fetch(url);
    const data = await r.json();
    if (data.results && data.results.length > 0) {
      // Get best artwork - replace 100x100bb with 600x900bb for high res
      const art = data.results[0].artworkUrl100;
      return art.replace('100x100bb', '600x900bb');
    }
  } catch(e) {
    console.error(`  iTunes failed for "${searchTerm}":`, e.message);
  }
  return null;
}

async function run() {
  const results = {};
  
  for (const item of titles) {
    console.log(`Fetching: ${item.search}`);
    
    // Try movie entity first, then tvShow
    let art = await fetchItunesArt(item.search, item.type);
    
    // If anime or tv didn't find as tvShow, try as movie
    if (!art && item.type !== 'movie') {
      art = await fetchItunesArt(item.search, 'movie');
    }
    
    // If still nothing, try plain search
    if (!art) {
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(item.search)}&limit=1`;
      try {
        const r = await fetch(url);
        const data = await r.json();
        if (data.results && data.results.length > 0 && data.results[0].artworkUrl100) {
          art = data.results[0].artworkUrl100.replace('100x100bb', '600x900bb');
        }
      } catch(e) {}
    }
    
    results[item.id] = art || null;
    console.log(`  -> ${art ? 'FOUND' : 'NOT FOUND'}`);
    
    // Rate limit
    await new Promise(r => setTimeout(r, 300));
  }
  
  // Output as JSON
  const fs = await import('fs');
  fs.writeFileSync('poster_urls.json', JSON.stringify(results, null, 2));
  console.log('\nDone! Results saved to poster_urls.json');
  console.log(`Found: ${Object.values(results).filter(v => v).length}/${titles.length}`);
}

run();
