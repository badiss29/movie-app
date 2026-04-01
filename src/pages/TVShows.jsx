import { CATALOG } from '../lib/mockData';
import MovieCard from '../components/movies/MovieCard';
import { Tv } from 'lucide-react';

export default function TVShows() {
  const tvShows = CATALOG.filter(item => item.type === 'tv');

  return (
    <div className="container mx-auto px-4 py-12 max-w-screen-2xl">
      <div className="flex items-center gap-3 mb-10">
        <Tv className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight">Popular TV Shows</h1>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pt-4 border-t border-border/50 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {tvShows.map((show) => (
          <MovieCard key={show.id} movie={show} />
        ))}
      </div>
    </div>
  );
}
