import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

function extractYear(dateStr) {
  if (!dateStr) return '';
  const match = dateStr.match(/\b(\d{4})\b/);
  return match ? match[1] : dateStr.substring(0, 4);
}

export default function MovieCard({ movie }) {
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = `https://fakeimg.pl/500x750/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}&font=bebas`;
  };

  const year = extractYear(movie.releaseDate);

  return (
    <Link to={`/movie/${movie.id}`} className="group relative block overflow-hidden rounded-xl bg-muted transition-all hover:scale-105 hover:shadow-xl hover:-translate-y-1">
      <div className="aspect-[2/3] w-full bg-muted/50 overflow-hidden relative">
        <img 
          src={movie.posterPath} 
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="p-3 space-y-1.5">
        <h3 className="font-semibold text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">{movie.title}</h3>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 text-yellow-500 font-medium">
            <Star className="h-3 w-3 fill-current" />
            {movie.rating}
          </span>
          <span className="text-border">•</span>
          <span>{year}</span>
        </div>
      </div>
    </Link>
  );
}
