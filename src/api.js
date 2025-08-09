import axios from 'axios';

const API_KEY = 'a81a1fe7';
const BASE_URL = 'http://www.omdbapi.com';

export const fetchTrendingMovies = async () => {
  const res = await axios.get(`${BASE_URL}/trending/movie/day?api_key=${API_KEY}`);
  return res.data.results;
};

export const searchMovies = async (query) => {
  const res = await axios.get(`${BASE_URL}/search/movie`, {
    params: {
      api_key: API_KEY,
      query,
    },
  });
  return res.data.results;
};

export const fetchMovieDetails = async (id) => {
  const res = await axios.get(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  return res.data;
};
export const fetchMovieCredits = async (id) => {
  const res = await axios.get(`${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`);
  return res.data.cast;
};

export const fetchRecommendations = async (id) => {
  const res = await axios.get(`${BASE_URL}/movie/${id}/recommendations?api_key=${API_KEY}`);
  return res.data.results;
};
export const fetchTrailer = async (id) => {
  const res = await axios.get(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`);
  return res.data.results.find(video => video.type === 'Trailer' && video.site === 'YouTube');
};
