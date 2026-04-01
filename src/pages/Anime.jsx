import { CATALOG } from '../lib/mockData';
import MovieCard from '../components/movies/MovieCard';
import { Swords } from 'lucide-react';

export default function Anime() {
  const animeList = CATALOG.filter(item => item.type === 'anime');

  return (
    <div className="container mx-auto px-4 py-12 max-w-screen-2xl">
      <div className="flex items-center gap-3 mb-10">
        <Swords className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight">Trending Anime</h1>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pt-4 border-t border-border/50 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {animeList.map((anime) => (
          <MovieCard key={anime.id} movie={anime} />
        ))}
      </div>
    </div>
  );
}
