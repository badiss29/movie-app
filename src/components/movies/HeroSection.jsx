import { Play, Info } from 'lucide-react';

export default function HeroSection({ movie }) {
  if (!movie) return null;
  
  return (
    <div className="relative h-[70vh] w-full min-h-[500px] overflow-hidden rounded-3xl mb-12 shadow-2xl">
      <div className="absolute inset-0">
        <img 
          src={movie.backdropPath} 
          alt={movie.title} 
          className="h-full w-full object-cover scale-105 animate-[slow-zoom_20s_ease-in-out_infinite_alternate]"
          onError={(e) => { e.target.onerror = null; e.target.src = `https://fakeimg.pl/1920x1080/101010/101010`; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent lg:via-background/50" />
      </div>
      
      <div className="relative h-full flex items-center z-10">
        <div className="px-8 md:px-12">
          <div className="max-w-2xl space-y-6 animate-in slide-in-from-bottom-8 duration-700 fade-in">
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres.map(genre => (
                <span key={genre} className="px-3 py-1 text-xs uppercase tracking-wider font-semibold rounded-full bg-primary/20 text-primary border border-primary/30 backdrop-blur-md">
                  {genre}
                </span>
              ))}
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg">
              {movie.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 line-clamp-3 leading-relaxed max-w-xl">
              {movie.overview}
            </p>
            <div className="flex flex-wrap gap-4 pt-6">
              <button className="flex items-center gap-2 px-8 py-3.5 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors shadow-lg hover:shadow-white/20">
                <Play className="h-5 w-5 fill-current" /> Play Trailer
              </button>
              <button className="flex items-center gap-2 px-8 py-3.5 bg-white/10 text-white font-bold rounded-full border border-white/20 backdrop-blur-md hover:bg-white/20 transition-colors">
                <Info className="h-5 w-5" /> More Info
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1.05); }
          100% { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
}
