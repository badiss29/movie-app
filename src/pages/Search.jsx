import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { CATALOG } from '../lib/mockData';
import MovieCard from '../components/movies/MovieCard';

export default function Search() {
  const [query, setQuery] = useState('');
  
  const results = query 
    ? CATALOG.filter(m => m.title.toLowerCase().includes(query.toLowerCase()) || m.overview.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="container mx-auto px-4 py-12 max-w-screen-2xl">
      <div className="max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-6 text-center">Search Movies</h1>
        <div className="relative group">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search by title, overview..." 
            className="w-full pl-12 pr-4 py-4 rounded-full bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg shadow-sm transition-all"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      
      {query && (
        <div className="animate-in fade-in duration-500">
          <h2 className="text-xl mb-6 text-muted-foreground">
            {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
          </h2>
          
          {results.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 text-muted-foreground bg-muted/20 rounded-3xl border border-dashed border-border mt-8">
              <SearchIcon className="h-16 w-16 mx-auto mb-6 opacity-20" />
              <p className="text-2xl font-bold mb-2 text-foreground">No movies found</p>
              <p className="text-lg">Try adjusting your search query.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
