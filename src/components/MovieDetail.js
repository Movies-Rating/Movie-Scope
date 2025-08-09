import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  fetchMovieDetails,
  fetchMovieCredits,
  fetchRecommendations,
  fetchTrailer
} from '../api';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [userReviews, setUserReviews] = useState([]);
  const [newReview, setNewReview] = useState('');

  useEffect(() => {
    fetchMovieDetails(id).then(setMovie);
    fetchMovieCredits(id).then(setCast);
    fetchRecommendations(id).then(setRecommendations);
    fetchTrailer(id).then(setTrailer);

    const savedReviews = JSON.parse(localStorage.getItem(`reviews_${id}`)) || [];
    setUserReviews(savedReviews);
  }, [id]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.trim()) return;

    const updated = [...userReviews, newReview.trim()];
    setUserReviews(updated);
    setNewReview('');
    localStorage.setItem(`reviews_${id}`, JSON.stringify(updated));
  };

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="movie-detail">
      <img
        src={`https://image.tmdb.org/t/p/w400${movie.poster_path}`}
        alt={movie.title}
      />
      <div>
        <h2>{movie.title}</h2>
        <p><strong>Release Date:</strong> {movie.release_date}</p>
        <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
        <p><strong>Genres:</strong> {movie.genres.map(g => g.name).join(', ')}</p>
        <p><strong>Overview:</strong><br />{movie.overview}</p>

        {/* 🎬 Trailer */}
        {trailer && (
          <div className="trailer">
            <h3>Watch Trailer</h3>
            <iframe
              width="100%"
              height="400"
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title="Movie Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        )}

        {/* 💬 Review Form */}
        <div className="review-section">
          <h3>Leave a Review</h3>
          <form onSubmit={handleReviewSubmit}>
            <textarea
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              placeholder="Write your review..."
              rows="4"
              required
            ></textarea>
            <br />
            <button type="submit">Submit Review</button>
          </form>
        </div>

        {/* 🧾 Reviews */}
        {userReviews.length > 0 && (
          <div className="reviews">
            <h3>User Reviews</h3>
            <ul>
              {userReviews.map((rev, idx) => (
                <li key={idx}>📝 {rev}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* 👥 Cast Section */}
      <div style={{ width: '100%' }}>
        <h3>Top Cast</h3>
        <div className="cast-list">
          {cast.slice(0, 5).map(actor => (
            <div key={actor.id} className="cast-card">
              <img
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                    : 'https://via.placeholder.com/100x150?text=No+Image'
                }
                alt={actor.name}
              />
              <p>{actor.name}</p>
              <small>as {actor.character}</small>
            </div>
          ))}
        </div>

        {/* 🎬 Recommendations */}
        <h3>Recommended Movies</h3>
        <div className="grid">
          {recommendations.slice(0, 6).map(movie => (
            <Link key={movie.id} to={`/movie/${movie.id}`} className="card">
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
              />
              <h4>{movie.title}</h4>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
