import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(saved);
  }, []);

  if (favorites.length === 0) {
    return (
      <div className="empty">
        <h2>No favorites yet 😢</h2>
        <p>Add some by clicking ❤️ on movies!</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {favorites.map(movie => (
        <Link key={movie.id} to={`/movie/${movie.id}`} className="card">
          <img src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} alt={movie.title} />
          <h3>{movie.title}</h3>
        </Link>
      ))}
    </div>
  );
}
