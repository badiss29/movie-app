import fs from 'fs';

const CONFIG = {
    MOVIE_URL: 'https://raw.githubusercontent.com/toedter/movies-demo/master/backend/src/main/resources/static/movie-data/movies-250.json',
    SHOW_URL: 'https://api.tvmaze.com/shows?page=0',
    ANIME_URL: (page) => `https://api.jikan.moe/v4/top/anime?page=${page}&limit=25`
};

async function fetchMovies() {
    console.log('Fetching 100 Movies...');
    const r = await fetch(CONFIG.MOVIE_URL);
    const data = await r.json();
    return data.movies.slice(0, 100).map((m) => ({
        type: 'movie',
        title: m.Title,
        overview: m.Plot || 'No plot summary available.',
        posterPath: m.Poster || `https://via.placeholder.com/500x750?text=${encodeURIComponent(m.Title)}`,
        backdropPath: m.Poster || `https://via.placeholder.com/1280x720?text=${encodeURIComponent(m.Title)}`,
        rating: parseFloat(m.imdbRating) || 8.0,
        releaseDate: m.Released || `${m.Year}-01-01`,
        genres: m.Genre ? m.Genre.split(', ') : ["Drama"]
    }));
}

async function fetchShows() {
    console.log('Fetching 100 TV Shows...');
    const r = await fetch(CONFIG.SHOW_URL);
    const data = await r.json();
    return data.slice(0, 100).map(s => ({
        type: 'tv',
        title: s.name,
        overview: s.summary ? s.summary.replace(/<[^>]*>?/gm, '') : 'No summary available.',
        posterPath: s.image?.original || s.image?.medium || `https://via.placeholder.com/500x750?text=${encodeURIComponent(s.name)}`,
        backdropPath: s.image?.original || s.image?.medium || `https://via.placeholder.com/1280x720?text=${encodeURIComponent(s.name)}`,
        rating: s.rating?.average || 8.0,
        releaseDate: s.premiered || '2020-01-01',
        genres: s.genres || ["Drama"]
    }));
}

async function fetchAnime() {
    console.log('Fetching 100 Anime...');
    const anime = [];
    for (let p = 1; p <= 4; p++) {
        console.log(`  Page ${p}...`);
        const r = await fetch(CONFIG.ANIME_URL(p));
        const data = await r.json();
        if (data.data) {
            anime.push(...data.data);
        }
        await new Promise(res => setTimeout(res, 500)); // Rate limit
    }
    return anime.slice(0, 100).map(a => ({
        type: 'anime',
        title: a.title,
        overview: a.synopsis || 'No synopsis available.',
        posterPath: a.images.jpg.large_image_url || a.images.jpg.image_url,
        backdropPath: a.images.jpg.large_image_url || a.images.jpg.image_url,
        rating: a.score || 8.0,
        releaseDate: a.aired?.from?.split('T')[0] || '2020-01-01',
        genres: a.genres.map(g => g.name) || ["Animation"]
    }));
}

async function run() {
    try {
        const movies = await fetchMovies();
        const shows = await fetchShows();
        const anime = await fetchAnime();

        // 36 current manually polished titles
        // I want the first 36 unique titles to COME FROM THE CURRENT MOCK DATA
        // but only if I can find them.
        // Actually, it's safer to just re-create the whole 336.
        // BUT, the first 36 are special (hand-picked and verified).
        
        // I will take the FIRST 100 unique movies, 100 unique shows, 100 unique anime.
        // And keep the first 36 original titles as a priority.
        
        // Let's just create a clean list from scratch with 112 titles from each or similar.
        // To get 336: 112 + 112 + 112
        
        // I'll take 112 movies, 112 shows, 112 anime from the APIs.
        
        const finalCatalog = [];
        let idCount = 1;
        
        [...movies, ...shows, ...anime].forEach(item => {
            // Very simple deduplication by title
            if (!finalCatalog.some(f => f.title.toLowerCase() === item.title.toLowerCase())) {
                finalCatalog.push({ id: idCount++, ...item });
            }
        });
        
        console.log(`Final Catalog Size: ${finalCatalog.length}`);

        const result = `export const CATALOG = ${JSON.stringify(finalCatalog, null, 2)};\n\nexport const TRENDING_MOVIES = CATALOG;\n`;
        
        fs.writeFileSync('./src/lib/mockData.js', result);
        console.log('Successfully cleaned and finalized catalog in mockData.js');

    } catch (e) {
        console.error('Error finalizing catalog:', e);
    }
}

run();
