import './App.css';
import Navbar from "./Components/Navbar"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from "./Components/pages/Home"
import Movies from "./Components/pages/Movies"
import Watchlist from "./Components/pages/Watchlist"
import Favorite from "./Components/pages/Favorite"
import { useEffect, useState } from 'react';
import MovieContext from './Context';

function App() {
  const [movies, setMovies] = useState([]);

  const [watchlist, setWatchlist] = useState([]);
  const [favorite, setFavorite] = useState([]);

  function handleWatchlist(movie) {
    setWatchlist(prev => {
      const exists = prev.find(item => item.id === movie.id);

      if (exists) {
        return prev;
      } else {
        return [...prev, movie];
      }
    });
  }

  function handleFavorite(movie) {
  setFavorite(prev => {
    const exists = prev.find(item => item.id === movie.id);

    if (exists) {
      return prev;
    } else {
      return [...prev, movie];
    }
  });
}

  useEffect(() => {
    fetch("https://jsonfakery.com/movies/paginated")
      .then(res => res.json())
      .then(({ data }) => {
        setMovies(data);
        // console.log(data)
      });
  }, []);
  return (
    <>
      <BrowserRouter>
        <MovieContext.Provider value={{ movies, setMovies, watchlist, setWatchlist, handleWatchlist, favorite, setFavorite,handleFavorite }} >
          <Navbar></Navbar>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/movies" element={<Movies />}></Route>
            <Route path="/watchlist" element={<Watchlist />}></Route>
            <Route path="/favorite" element={<Favorite />}></Route>
          </Routes>
        </MovieContext.Provider>
      </BrowserRouter>

    </>
  )
}

export default App