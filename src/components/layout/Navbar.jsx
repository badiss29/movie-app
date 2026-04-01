import { Link } from 'react-router-dom';
import { Film, Search, Bookmark } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center mx-auto px-4">
        <div className="mr-4 hidden md:flex">
          <Link to="/" className="mr-6 flex items-center space-x-2">
            <Film className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">
              CineVerse
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link to="/" className="transition-colors hover:text-foreground/80 text-foreground/60">Movies</Link>
            <Link to="/tv" className="transition-colors hover:text-foreground/80 text-foreground/60">TV Shows</Link>
            <Link to="/anime" className="transition-colors hover:text-foreground/80 text-foreground/60">Anime</Link>
            <Link to="/genres" className="transition-colors hover:text-foreground/80 text-foreground/60">Genres</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
             <Link to="/search" className="flex items-center px-4 py-2 text-sm text-muted-foreground bg-muted rounded-md hover:bg-muted/80">
               <Search className="mr-2 h-4 w-4" />
               <span>Search movies...</span>
             </Link>
          </div>
          <nav className="flex items-center">
            <Link to="/watchlist" className="flex items-center space-x-2 px-4 py-2 hover:bg-accent rounded-md">
              <Bookmark className="h-4 w-4" />
              <span className="hidden sm:inline">Watchlist</span>
            </Link>
          </nav>
        </div>
      </div>
    </nav>
  );
}
