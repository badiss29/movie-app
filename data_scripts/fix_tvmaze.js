import fs from 'fs';

const tvmaze = [
  { id: 17, q: "Succession" },
  { id: 18, q: "The Boys" },
  { id: 19, q: "The Office" },
  { id: 21, q: "Better Call Saul" },
  { id: 24, q: "Severance" },
  { id: 26, q: "Fullmetal Alchemist: Brotherhood" }
];

async function run() {
  const fixes = {};
  for (const item of tvmaze) {
    const res = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(item.q)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.image && data.image.original) {
        fixes[item.id] = data.image.original;
      }
    }
  }

  let content = fs.readFileSync('./src/lib/mockData.js', 'utf8');
  for (const [id, url] of Object.entries(fixes)) {
    const posterRegex = new RegExp(`(id:\\s*${id},.*?posterPath:\\s*)"[^"]*"`, 's');
    const backdropRegex = new RegExp(`(id:\\s*${id},.*?backdropPath:\\s*)"[^"]*"`, 's');
    content = content.replace(posterRegex, `$1"${url}"`);
    content = content.replace(backdropRegex, `$1"${url}"`);
  }

  fs.writeFileSync('./src/lib/mockData.js', content);
  console.log("Fixed with TVMaze!");
}
run();
