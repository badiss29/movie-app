import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';
import Search from './pages/Search';
import Genres from './pages/Genres';
import TVShows from './pages/TVShows';
import Anime from './pages/Anime';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="tv" element={<TVShows />} />
          <Route path="anime" element={<Anime />} />
          <Route path="movie/:id" element={<MovieDetails />} />
          <Route path="search" element={<Search />} />
          <Route path="genres" element={<Genres />} />
          <Route path="watchlist" element={<Watchlist />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
