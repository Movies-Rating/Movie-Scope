import React, { useEffect, useState } from 'react';
import { fetchTrendingMovies } from '../api';
import { Link } from 'react-router-dom';

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetchTrendingMovies().then(setMovies);
    const saved = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(saved);
  }, []);

  const toggleFavorite = (movie) => {
    const isFav = favorites.some(fav => fav.id === movie.id);
    const updated = isFav
      ? favorites.filter(fav => fav.id !== movie.id)
      : [...favorites, movie];

    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  const isFavorite = (id) => favorites.some(f => f.id === id);

  return (
    <div className="grid">
      {movies.map(movie => (
        <div key={movie.id} className="card">
          {/* ❤️ Favorite Button Top Right */}
          <div
            className="favorite-icon"
            onClick={() => toggleFavorite(movie)}
            title={isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite(movie.id) ? '❤️' : '🤍'}
          </div>

          <Link to={`/movie/${movie.id}`}>
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title}
            />
            <h3>{movie.title}</h3>
          </Link>
        </div>
      ))}
    </div>
  );
}
