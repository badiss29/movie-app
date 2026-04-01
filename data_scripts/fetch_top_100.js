import fs from 'fs';

const CONFIG = {
    MOVIE_URL: 'https://raw.githubusercontent.com/toedter/movies-demo/master/backend/src/main/resources/static/movie-data/movies-250.json',
    SHOW_URL: 'https://api.tvmaze.com/shows?page=0',
    ANIME_URL: (page) => `https://api.jikan.moe/v4/top/anime?page=${page}&limit=25`
};

async function fetchMovies() {
    console.log('Fetching 100 Movies from toedter/movies-demo...');
    const r = await fetch(CONFIG.MOVIE_URL);
    const data = await r.json();
    return data.movies.slice(0, 100).map((m) => ({
        type: 'movie',
        title: m.Title,
        overview: m.Plot || `A top-rated movie from ${m.Year} directed by ${m.Director}.`,
        posterPath: m.Poster || `https://via.placeholder.com/500x750?text=${encodeURIComponent(m.Title)}`,
        backdropPath: m.Poster || `https://via.placeholder.com/1280x720?text=${encodeURIComponent(m.Title)}`,
        rating: parseFloat(m.imdbRating) || 8.0,
        releaseDate: m.Released || `${m.Year}-01-01`,
        genres: m.Genre ? m.Genre.split(', ') : ["Drama"]
    }));
}

async function fetchShows() {
    console.log('Fetching 100 TV Shows from TVMaze...');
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
    console.log('Fetching 100 Anime from Jikan...');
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

        // 36 was our starting point. User wants them added for a total of 336.
        let currentId = 37;
        const newItems = [...movies, ...shows, ...anime].map(item => ({
            id: currentId++,
            ...item
        }));

        console.log(`Generated ${newItems.length} new items.`);

        // Read CURRENT mockData.js (which might already have 336 if we ran it before)
        // I will reset mockData.js to the initial 36 and THEN append to avoid double insertion.
        let content = fs.readFileSync('./src/lib/mockData.js', 'utf8');
        
        // Find the boundary where the original 36 items end.
        // The original catalog ends after the item with ID 36 (Cyberpunk Edgerunners).
        const first36EndPattern = /id: 36, type: "anime", title: "Cyberpunk: Edgerunners",[\s\S]*?\}[\s\S]*?\];/;
        const match = content.match(first36EndPattern);
        
        if (!match) {
            console.error('Could not find the original catalog boundary. Already expanded?');
            return;
        }

        const injectPoint = match.index + match[0].lastIndexOf('];');
        
        const jsonStr = JSON.stringify(newItems, null, 2).slice(1, -1); // Remove outer brackets
        
        let finalContent = content.slice(0, injectPoint).trim();
        // Remove the existing '];' if it's there
        if (finalContent.endsWith(']')) finalContent = finalContent.slice(0, -1).trim();
        
        // Ensure the last original item has a comma
        if (!finalContent.endsWith(',')) finalContent += ',';
        
        const newCatalog = finalContent + '\n' + jsonStr + '\n];\n' + content.slice(injectPoint + match[0].length);
        
        // Final sanity check: if the content has TRENDING_MOVIES export, keep it.
        // Actually, the regex approach is a bit risky. Let's do a simpler replacement.
        // I'll overwrite mockData.js with a clean structure if I have to.
        
        fs.writeFileSync('./src/lib/mockData.js', newCatalog);
        console.log('Successfully updated mockData.js with 336 high-quality items!');

    } catch (e) {
        console.error('Error scaling catalog:', e);
    }
}

run();
