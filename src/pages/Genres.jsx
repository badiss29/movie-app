import { CATALOG } from '../lib/mockData';
import MovieCard from '../components/movies/MovieCard';
import { useState } from 'react';

const ALL_GENRES = [...new Set(CATALOG.flatMap(m => m.genres))].sort();

export default function Genres() {
  const [selectedGenre, setSelectedGenre] = useState(ALL_GENRES[0]);

  const filteredMovies = CATALOG.filter(m => m.genres.includes(selectedGenre));

  return (
    <div className="container mx-auto px-4 py-12 max-w-screen-2xl">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">Browse by Genre</h1>
      
      <div className="flex flex-wrap gap-3 mb-10 overflow-hidden">
        {ALL_GENRES.map(genre => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-6 py-3 rounded-full font-semibold transition-all border ${
              selectedGenre === genre
                ? 'bg-primary text-primary-foreground border-primary shadow-lg scale-105'
                : 'bg-muted/50 border-transparent hover:bg-muted text-muted-foreground hover:text-foreground hover:scale-105'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
