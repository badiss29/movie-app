import { useState, useEffect } from 'react';
import MovieCard from '../components/movies/MovieCard';
import { Bookmark } from 'lucide-react';

export default function Watchlist() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setMovies(saved);
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 max-w-screen-2xl">
      <div className="flex items-center gap-3 mb-10">
        <Bookmark className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight">Your Watchlist</h1>
      </div>
      
      {movies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Bookmark className="h-16 w-16 mb-4 opacity-20" />
          <h2 className="text-2xl font-bold mb-2">Your watchlist is empty</h2>
          <p>Explore trending movies and add them here!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pt-4 border-t border-border/50">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
