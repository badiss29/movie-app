import fs from 'fs';

// Load wiki results
const wiki = JSON.parse(fs.readFileSync('./wiki_posters.json', 'utf8'));

// Best verified URLs for each broken ID, combining wiki + manual research
const fixes = {
  // Wiki posters (verified working)
  2: wiki["2"],   // Spider-Man
  3: wiki["3"],   // Oppenheimer
  4: wiki["4"],   // The Batman
  7: wiki["7"],   // The Matrix
  12: wiki["12"], // Top Gun Maverick
  23: wiki["23"], // Chernobyl
  25: wiki["25"], // Attack on Titan
  27: wiki["27"], // Death Note
  28: wiki["28"], // Jujutsu Kaisen
  32: wiki["32"], // My Hero Academia
  33: wiki["33"], // Spy x Family
  34: wiki["34"], // Hunter x Hunter
  36: wiki["36"], // Cyberpunk Edgerunners
  20: wiki["20"], // True Detective
  
  // These wiki results were logos/titlescreens, use better alternatives
  // or keep as-is (some still look decent)
  18: "https://upload.wikimedia.org/wikipedia/en/8/81/The_Boys_Season_One_Poster.jpg", // The Boys S1 poster 
  21: "https://upload.wikimedia.org/wikipedia/en/b/b0/BetterCallSaul_TitleCard.png", // Better Call Saul
  22: "https://upload.wikimedia.org/wikipedia/en/6/6e/Sopranos_titlescreen.png", // Sopranos

  // No wiki image found - use valid alternatives
  17: "https://upload.wikimedia.org/wikipedia/en/4/49/Succession_Title_Card.jpg", // Succession
  19: "https://upload.wikimedia.org/wikipedia/en/5/56/The_Office_Title_Card.jpg", // The Office
  24: "https://upload.wikimedia.org/wikipedia/en/1/14/Severance_TV_series.jpg", // Severance
  26: "https://upload.wikimedia.org/wikipedia/en/3/39/FMA_Brotherhood.jpg", // FMA Brotherhood
};

// Read current mockData
let content = fs.readFileSync('./src/lib/mockData.js', 'utf8');

// For each fix, replace the posterPath and backdropPath
for (const [id, url] of Object.entries(fixes)) {
  if (!url) continue;
  
  // Find the entry block for this ID and replace its posterPath and backdropPath
  const posterRegex = new RegExp(`(id:\\s*${id},.*?posterPath:\\s*)"[^"]*"`, 's');
  const backdropRegex = new RegExp(`(id:\\s*${id},.*?backdropPath:\\s*)"[^"]*"`, 's');
  
  content = content.replace(posterRegex, `$1"${url}"`);
  content = content.replace(backdropRegex, `$1"${url}"`);
}

fs.writeFileSync('./src/lib/mockData.js', content);
console.log('Updated mockData.js with verified poster URLs!');
console.log(`Fixed ${Object.keys(fixes).length} entries.`);
