// Generate catalog with top 100 movies, 100 anime, 100 TV shows by IMDB rating
// Uses OMDB API (free tier: 1000 req/day)

const API_KEY = '4a3b711b';
const DELAY = 350; // ms between requests to avoid rate limiting

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function fetchOMDB(title, year, type) {
  let url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(title)}`;
  if (year) url += `&y=${year}`;
  if (type) url += `&type=${type}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.Response === 'True') return data;
    // Try without year
    if (year) {
      url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(title)}`;
      if (type) url += `&type=${type}`;
      const res2 = await fetch(url);
      const data2 = await res2.json();
      if (data2.Response === 'True') return data2;
    }
    return null;
  } catch (e) {
    console.error(`Error fetching ${title}:`, e.message);
    return null;
  }
}

// Top 100 Movies by IMDB rating
const TOP_MOVIES = [
  ["The Shawshank Redemption", 1994],
  ["The Godfather", 1972],
  ["The Dark Knight", 2008],
  ["The Godfather Part II", 1974],
  ["12 Angry Men", 1957],
  ["Schindler's List", 1993],
  ["The Lord of the Rings: The Return of the King", 2003],
  ["Pulp Fiction", 1994],
  ["The Lord of the Rings: The Fellowship of the Ring", 2001],
  ["The Good, the Bad and the Ugly", 1966],
  ["Forrest Gump", 1994],
  ["Fight Club", 1999],
  ["Inception", 2010],
  ["The Lord of the Rings: The Two Towers", 2002],
  ["Star Wars: Episode V - The Empire Strikes Back", 1980],
  ["The Matrix", 1999],
  ["Goodfellas", 1990],
  ["One Flew Over the Cuckoo's Nest", 1975],
  ["Se7en", 1995],
  ["Seven Samurai", 1954],
  ["It's a Wonderful Life", 1946],
  ["The Silence of the Lambs", 1991],
  ["Saving Private Ryan", 1998],
  ["City of God", 2002],
  ["Life Is Beautiful", 1997],
  ["The Green Mile", 1999],
  ["Star Wars", 1977],
  ["Interstellar", 2014],
  ["Terminator 2: Judgment Day", 1991],
  ["Back to the Future", 1985],
  ["Spirited Away", 2001],
  ["Psycho", 1960],
  ["The Pianist", 2002],
  ["Léon: The Professional", 1994],
  ["Parasite", 2019],
  ["The Lion King", 1994],
  ["Gladiator", 2000],
  ["American History X", 1998],
  ["The Usual Suspects", 1995],
  ["The Departed", 2006],
  ["The Prestige", 2006],
  ["Casablanca", 1942],
  ["Whiplash", 2014],
  ["The Intouchables", 2011],
  ["Modern Times", 1936],
  ["Once Upon a Time in the West", 1968],
  ["Hara-Kiri", 1962],
  ["Rear Window", 1954],
  ["Cinema Paradiso", 1988],
  ["Alien", 1979],
  ["City Lights", 1931],
  ["Apocalypse Now", 1979],
  ["Memento", 2000],
  ["Indiana Jones and the Raiders of the Lost Ark", 1981],
  ["Django Unchained", 2012],
  ["WALL-E", 2008],
  ["The Lives of Others", 2006],
  ["Sunset Boulevard", 1950],
  ["Paths of Glory", 1957],
  ["The Shining", 1980],
  ["The Great Dictator", 1940],
  ["Witness for the Prosecution", 1957],
  ["Aliens", 1986],
  ["American Beauty", 1999],
  ["The Dark Knight Rises", 2012],
  ["Inglourious Basterds", 2009],
  ["Dr. Strangelove", 1964],
  ["Oldboy", 2003],
  ["Coco", 2017],
  ["Amadeus", 1984],
  ["Toy Story", 1995],
  ["Das Boot", 1981],
  ["Avengers: Infinity War", 2018],
  ["Good Will Hunting", 1997],
  ["Princess Mononoke", 1997],
  ["Requiem for a Dream", 2000],
  ["Toy Story 3", 2010],
  ["3 Idiots", 2009],
  ["Star Wars: Episode VI - Return of the Jedi", 1983],
  ["Eternal Sunshine of the Spotless Mind", 2004],
  ["Singin' in the Rain", 1952],
  ["Full Metal Jacket", 1987],
  ["2001: A Space Odyssey", 1968],
  ["Reservoir Dogs", 1992],
  ["Braveheart", 1995],
  ["A Clockwork Orange", 1971],
  ["Taxi Driver", 1976],
  ["Shutter Island", 2010],
  ["Snatch", 2000],
  ["Scarface", 1983],
  ["The Truman Show", 1998],
  ["No Country for Old Men", 2007],
  ["Kill Bill: Vol. 1", 2003],
  ["There Will Be Blood", 2007],
  ["The Wolf of Wall Street", 2013],
  ["Joker", 2019],
  ["Avengers: Endgame", 2019],
  ["The Grand Budapest Hotel", 2014],
  ["Gone Girl", 2014],
  ["Blade Runner", 1982],
];

// Top 100 Anime by IMDB/MAL rating
const TOP_ANIME = [
  ["Spirited Away", 2001],
  ["Grave of the Fireflies", 1988],
  ["Princess Mononoke", 1997],
  ["My Neighbor Totoro", 1988],
  ["Howl's Moving Castle", 2004],
  ["Akira", 1988],
  ["Ghost in the Shell", 1995],
  ["Nausicaä of the Valley of the Wind", 1984],
  ["Cowboy Bebop", 1998],
  ["Neon Genesis Evangelion", 1995],
  ["Fullmetal Alchemist: Brotherhood", 2009],
  ["Death Note", 2006],
  ["Attack on Titan", 2013],
  ["One Punch Man", 2015],
  ["Steins;Gate", 2011],
  ["Hunter x Hunter", 2011],
  ["Code Geass", 2006],
  ["Dragon Ball Z", 1989],
  ["Naruto", 2002],
  ["One Piece", 1999],
  ["Demon Slayer", 2019],
  ["My Hero Academia", 2016],
  ["Mob Psycho 100", 2016],
  ["Jujutsu Kaisen", 2020],
  ["Vinland Saga", 2019],
  ["The Promised Neverland", 2019],
  ["Made in Abyss", 2017],
  ["Re:Zero", 2016],
  ["Sword Art Online", 2012],
  ["Tokyo Ghoul", 2014],
  ["Parasyte", 2014],
  ["Erased", 2016],
  ["Your Name", 2016],
  ["A Silent Voice", 2016],
  ["Weathering with You", 2019],
  ["Perfect Blue", 1997],
  ["Paprika", 2006],
  ["Millennium Actress", 2001],
  ["Tokyo Godfathers", 2003],
  ["Samurai Champloo", 2004],
  ["Trigun", 1998],
  ["Rurouni Kenshin", 1996],
  ["Bleach", 2004],
  ["Fairy Tail", 2009],
  ["Black Clover", 2017],
  ["Spy x Family", 2022],
  ["Chainsaw Man", 2022],
  ["Bocchi the Rock!", 2022],
  ["Cyberpunk: Edgerunners", 2022],
  ["Ranking of Kings", 2021],
  ["Odd Taxi", 2021],
  ["86", 2021],
  ["Wonder Egg Priority", 2021],
  ["Dr. Stone", 2019],
  ["Fire Force", 2019],
  ["Dororo", 2019],
  ["The Rising of the Shield Hero", 2019],
  ["Overlord", 2015],
  ["That Time I Got Reincarnated as a Slime", 2018],
  ["Konosuba", 2016],
  ["No Game No Life", 2014],
  ["Log Horizon", 2013],
  ["Kill la Kill", 2013],
  ["Psycho-Pass", 2012],
  ["Fate/Zero", 2011],
  ["Puella Magi Madoka Magica", 2011],
  ["Durarara!!", 2010],
  ["Angel Beats!", 2010],
  ["Toradora!", 2008],
  ["Clannad", 2007],
  ["Gurgurren Lagann", 2007],
  ["Claymore", 2007],
  ["Elfen Lied", 2004],
  ["Monster", 2004],
  ["Berserk", 1997],
  ["Wolf's Rain", 2003],
  ["Serial Experiments Lain", 1998],
  ["Great Teacher Onizuka", 1999],
  ["Inuyasha", 2000],
  ["Yu Yu Hakusho", 1992],
  ["Slam Dunk", 1993],
  ["Sailor Moon", 1992],
  ["Neon Genesis Evangelion: The End of Evangelion", 1997],
  ["Castle in the Sky", 1986],
  ["Kiki's Delivery Service", 1989],
  ["Porco Rosso", 1992],
  ["The Wind Rises", 2013],
  ["The Tale of the Princess Kaguya", 2013],
  ["When Marnie Was There", 2014],
  ["Wolf Children", 2012],
  ["Summer Wars", 2009],
  ["The Girl Who Leapt Through Time", 2006],
  ["Redline", 2009],
  ["Promare", 2019],
  ["Belle", 2021],
  ["Josee, the Tiger and the Fish", 2020],
  ["Violet Evergarden", 2018],
  ["March Comes in Like a Lion", 2016],
  ["Haikyuu!!", 2014],
  ["Mushishi", 2005],
];

// Top 100 TV Shows by IMDB rating
const TOP_TV_SHOWS = [
  ["Breaking Bad", 2008],
  ["Planet Earth II", 2016],
  ["Planet Earth", 2006],
  ["Band of Brothers", 2001],
  ["Chernobyl", 2019],
  ["The Wire", 2002],
  ["Game of Thrones", 2011],
  ["The Sopranos", 1999],
  ["Blue Planet II", 2017],
  ["Our Planet", 2019],
  ["Cosmos: A Spacetime Odyssey", 2014],
  ["Cosmos", 1980],
  ["Sherlock", 2010],
  ["The Office", 2005],
  ["Friends", 1994],
  ["Stranger Things", 2016],
  ["Dark", 2017],
  ["The Mandalorian", 2019],
  ["True Detective", 2014],
  ["Fargo", 2014],
  ["Better Call Saul", 2015],
  ["Peaky Blinders", 2013],
  ["Black Mirror", 2011],
  ["Westworld", 2016],
  ["Mindhunter", 2017],
  ["The Crown", 2016],
  ["Narcos", 2015],
  ["The Witcher", 2019],
  ["House of Cards", 2013],
  ["Ozark", 2017],
  ["The Boys", 2019],
  ["Succession", 2018],
  ["The Last of Us", 2023],
  ["Ted Lasso", 2020],
  ["Severance", 2022],
  ["Squid Game", 2021],
  ["Mare of Easttown", 2021],
  ["The Queen's Gambit", 2020],
  ["Wednesday", 2022],
  ["House of the Dragon", 2022],
  ["The Bear", 2022],
  ["Yellowstone", 2018],
  ["Euphoria", 2019],
  ["Loki", 2021],
  ["WandaVision", 2021],
  ["The Haunting of Hill House", 2018],
  ["Fleabag", 2016],
  ["Money Heist", 2017],
  ["Arcane", 2021],
  ["Invincible", 2021],
  ["The Expanse", 2015],
  ["Homeland", 2011],
  ["Mr. Robot", 2015],
  ["Vikings", 2013],
  ["The Walking Dead", 2010],
  ["Dexter", 2006],
  ["Lost", 2004],
  ["Prison Break", 2005],
  ["Suits", 2011],
  ["How I Met Your Mother", 2005],
  ["The Big Bang Theory", 2007],
  ["Modern Family", 2009],
  ["Brooklyn Nine-Nine", 2013],
  ["Parks and Recreation", 2009],
  ["Seinfeld", 1989],
  ["Curb Your Enthusiasm", 2000],
  ["It's Always Sunny in Philadelphia", 2005],
  ["Arrested Development", 2003],
  ["The Good Place", 2016],
  ["Schitt's Creek", 2015],
  ["Downton Abbey", 2010],
  ["The Handmaid's Tale", 2017],
  ["Killing Eve", 2018],
  ["Bodyguard", 2018],
  ["Line of Duty", 2012],
  ["Luther", 2010],
  ["Doctor Who", 2005],
  ["The X-Files", 1993],
  ["Twin Peaks", 1990],
  ["Hannibal", 2013],
  ["Dexter: New Blood", 2021],
  ["The Umbrella Academy", 2019],
  ["Lucifer", 2016],
  ["The Flash", 2014],
  ["Gotham", 2014],
  ["Daredevil", 2015],
  ["The Punisher", 2017],
  ["Jessica Jones", 2015],
  ["Altered Carbon", 2018],
  ["Sense8", 2015],
  ["Orphan Black", 2013],
  ["Fringe", 2008],
  ["Battlestar Galactica", 2003],
  ["Firefly", 2002],
  ["The Twilight Zone", 1959],
  ["Mad Men", 2007],
  ["The Americans", 2013],
  ["Boardwalk Empire", 2010],
  ["Rome", 2005],
  ["The Shield", 2002],
];

async function buildCatalog() {
  const catalog = [];
  let id = 1;
  
  const processItem = async (title, year, type, catalogType) => {
    await sleep(DELAY);
    const omdbType = catalogType === 'anime' ? undefined : (catalogType === 'tv' ? 'series' : 'movie');
    const data = await fetchOMDB(title, year, omdbType);
    if (!data) {
      console.log(`  SKIP: ${title} (${year}) - not found`);
      return null;
    }
    
    const rating = parseFloat(data.imdbRating) || 0;
    const poster = data.Poster && data.Poster !== 'N/A' ? data.Poster : null;
    const genres = data.Genre ? data.Genre.split(', ') : [];
    
    const item = {
      id: id++,
      type: catalogType,
      title: data.Title || title,
      overview: data.Plot && data.Plot !== 'N/A' ? data.Plot : `A ${catalogType === 'tv' ? 'TV show' : catalogType} title.`,
      posterPath: poster || `https://fakeimg.pl/500x750/1a1a1a/ffffff?text=${encodeURIComponent(title)}&font=bebas`,
      backdropPath: poster || `https://fakeimg.pl/1920x1080/1a1a1a/ffffff?text=${encodeURIComponent(title)}&font=bebas`,
      rating: rating,
      releaseDate: data.Released && data.Released !== 'N/A' ? data.Released : `01 Jan ${year}`,
      genres: genres,
    };
    
    console.log(`  OK: ${item.title} (${item.rating})`);
    return item;
  };

  // Process movies
  console.log('\n=== Fetching Top 100 Movies ===');
  for (const [title, year] of TOP_MOVIES) {
    const item = await processItem(title, year, 'movie', 'movie');
    if (item) catalog.push(item);
  }

  // Process anime
  console.log('\n=== Fetching Top 100 Anime ===');
  // Remove duplicates that were already added as movies (Spirited Away, Princess Mononoke)
  const movieTitles = new Set(catalog.map(c => c.title.toLowerCase()));
  for (const [title, year] of TOP_ANIME) {
    if (movieTitles.has(title.toLowerCase())) {
      // Update existing entry to anime type
      const existing = catalog.find(c => c.title.toLowerCase() === title.toLowerCase());
      if (existing) existing.type = 'anime';
      console.log(`  MOVED to anime: ${title}`);
      continue;
    }
    const item = await processItem(title, year, undefined, 'anime');
    if (item) {
      catalog.push(item);
      movieTitles.add(item.title.toLowerCase());
    }
  }

  // Process TV shows
  console.log('\n=== Fetching Top 100 TV Shows ===');
  for (const [title, year] of TOP_TV_SHOWS) {
    if (movieTitles.has(title.toLowerCase())) {
      console.log(`  SKIP duplicate: ${title}`);
      continue;
    }
    const item = await processItem(title, year, 'series', 'tv');
    if (item) {
      catalog.push(item);
      movieTitles.add(item.title.toLowerCase());
    }
  }

  return catalog;
}

async function main() {
  console.log('Starting catalog generation...');
  console.log(`Will fetch ~300 titles from OMDB API`);
  
  const catalog = await buildCatalog();
  
  // Reassign IDs sequentially
  catalog.forEach((item, i) => item.id = i + 1);
  
  const counts = {
    movie: catalog.filter(c => c.type === 'movie').length,
    anime: catalog.filter(c => c.type === 'anime').length,
    tv: catalog.filter(c => c.type === 'tv').length,
  };
  
  console.log(`\n=== Summary ===`);
  console.log(`Movies: ${counts.movie}`);
  console.log(`Anime: ${counts.anime}`);
  console.log(`TV Shows: ${counts.tv}`);
  console.log(`Total: ${catalog.length}`);
  
  // Write to file
  const content = `export const CATALOG = ${JSON.stringify(catalog, null, 2)};\n`;
  const fs = await import('fs');
  fs.writeFileSync('./src/lib/mockData.js', content);
  console.log('\nCatalog written to src/lib/mockData.js');
}

main().catch(console.error);
