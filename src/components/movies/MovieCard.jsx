import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = `https://fakeimg.pl/500x750/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}&font=bebas`;
  };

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
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4">
        <h3 className="font-bold text-white line-clamp-1">{movie.title}</h3>
        <div className="mt-2 flex items-center gap-2 text-sm text-gray-300">
          <span className="flex items-center gap-1 text-yellow-400 font-medium">
             <Star className="h-3.5 w-3.5 fill-current" />
             {movie.rating}
          </span>
          <span>•</span>
          <span>{movie.releaseDate.substring(0, 4)}</span>
        </div>
      </div>
    </Link>
  );
}
