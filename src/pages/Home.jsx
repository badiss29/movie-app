import { CATALOG } from '../lib/mockData';
import HeroSection from '../components/movies/HeroSection';
import MovieCard from '../components/movies/MovieCard';

export default function Home() {
  const trendingMovies = CATALOG.filter(m => m.type === 'movie');
  const featuredMovie = trendingMovies[0];

  return (
    <div className="container mx-auto px-4 py-8 max-w-screen-2xl">
      <HeroSection movie={featuredMovie} />
      
      <div className="mt-12 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Trending Movies</h2>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {trendingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}
