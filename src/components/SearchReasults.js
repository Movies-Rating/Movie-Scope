// src/components/SearchResults.js
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { searchMovies } from '../api';

export default function SearchResults() {
  const { query } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    searchMovies(query).then(setResults);
  }, [query]);

  if (results.length === 0) return <p>No results found.</p>;

  return (
    <div className="grid">
      {results.map(movie => (
        <Link key={movie.id} to={`/movie/${movie.id}`} className="card">
          <img src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} alt={movie.title} />
          <h3>{movie.title}</h3>
        </Link>
      ))}
    </div>
  );
}
