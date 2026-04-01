import { useParams } from 'react-router-dom';
import { CATALOG } from '../lib/mockData';
import { Star, Clock, Calendar, Bookmark, BookmarkCheck } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function MovieDetails() {
  const { id } = useParams();
  const movie = CATALOG.find(m => m.id === parseInt(id));
  const [inWatchlist, setInWatchlist] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setInWatchlist(saved.some(m => m.id === movie?.id));
  }, [movie]);

  const toggleWatchlist = () => {
    if (!movie) return;
    const saved = JSON.parse(localStorage.getItem('watchlist') || '[]');
    if (inWatchlist) {
      const updated = saved.filter(m => m.id !== movie.id);
      localStorage.setItem('watchlist', JSON.stringify(updated));
      setInWatchlist(false);
    } else {
      saved.push(movie);
      localStorage.setItem('watchlist', JSON.stringify(saved));
      setInWatchlist(true);
    }
  };

  if (!movie) return <div className="text-center py-20 text-2xl font-bold">Movie not found</div>;

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)]">
      <div className="absolute inset-0 h-[60vh] z-0">
        <img 
          src={movie.backdropPath} 
          alt={movie.title} 
          className="h-full w-full object-cover opacity-30 blur-sm"
          onError={(e) => { e.target.onerror = null; e.target.src = `https://fakeimg.pl/1920x1080/101010/101010`; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4 py-8 pt-16 max-w-screen-xl flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-1/3 lg:w-1/4 shrink-0 mt-8 md:mt-24">
          <div className="aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative group bg-muted">
            <img 
              src={movie.posterPath} 
              alt={movie.title}
              className="h-full w-full object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = `https://fakeimg.pl/500x750/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}&font=bebas`; }}
            />
          </div>
        </div>
        
        <div className="w-full md:w-2/3 lg:w-3/4 flex flex-col justify-end pb-12 mt-8 md:mt-48">
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres.map(genre => (
              <span key={genre} className="px-3 py-1 bg-secondary/80 backdrop-blur-md rounded-md text-sm font-medium">
                {genre}
              </span>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">{movie.title}</h1>
          
          <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
            <div className="flex items-center gap-2 text-yellow-500 font-bold text-lg">
              <Star className="h-5 w-5 fill-current" />
              {movie.rating} / 10
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              {movie.releaseDate}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              148 min
            </div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-3">Overview</h3>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {movie.overview}
            </p>
          </div>
          
          <div>
            <button 
              onClick={toggleWatchlist}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all shadow-lg ${
                inWatchlist 
                ? 'bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30' 
                : 'bg-white text-black hover:bg-white/90 hover:shadow-white/20'
              }`}
            >
              {inWatchlist ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
              {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
