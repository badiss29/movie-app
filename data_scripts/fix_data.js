import fs from 'fs';
import { CATALOG } from './src/lib/mockData.js';

async function fetchItunes(title) {
  const q = encodeURIComponent(title);
  try {
    const r = await fetch(`https://itunes.apple.com/search?term=${q}&limit=1`);
    const data = await r.json();
    if (data.results && data.results.length > 0) {
      // replace 100x100bb with 600x900bb or similar for High Res
      let url = data.results[0].artworkUrl100;
      url = url.replace('100x100bb', '600x900bb');
      return url;
    }
  } catch(e) {}
  return null;
}

async function fetchJikan(title) {
  const q = encodeURIComponent(title);
  try {
    const r = await fetch(`https://api.jikan.moe/v4/anime?q=${q}&limit=1`);
    const data = await r.json();
    if (data.data && data.data.length > 0) {
      return data.data[0].images.jpg.large_image_url;
    }
  } catch(e) {}
  return null;
}

async function run() {
  const updated = [];
  for (let item of CATALOG) {
    let img = null;
    console.log("Fixing", item.title);
    if (item.type === 'anime') {
      img = await fetchJikan(item.title);
      if (!img) img = await fetchItunes(item.title); 
    } else {
      img = await fetchItunes(item.title);
    }
    
    // Also generate a decent background by using picsum or keeping the original if it wasn't broken.
    // TMDB original background was used. Let's just use a high res unsplash or picsum abstract for backdrop
    const hash = item.title.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0);
    const bgImg = `https://picsum.photos/seed/${hash}/1920/1080`;

    if (img) {
      item.posterPath = img;
      item.backdropPath = bgImg; // using picsum for background because posters don't make good backgrounds
    }
    updated.push(item);
    await new Promise(r => setTimeout(r, 500)); // rate limit
  }

  const jsContent = `export const CATALOG = ${JSON.stringify(updated, null, 2)};\n\nexport const TRENDING_MOVIES = CATALOG;`;
  fs.writeFileSync('./src/lib/mockData.js', jsContent);
  console.log("Done!");
}

run();
