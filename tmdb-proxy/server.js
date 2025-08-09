import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

// Example: GET /trending/movie/week
app.get("/trending/:type/:time", async (req, res) => {
  try {
    const { type, time } = req.params;
    const response = await axios.get(`${TMDB_BASE_URL}/trending/${type}/${time}`, {
      params: { api_key: process.env.TMDB_API_KEY }
    });
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch trending" });
  }
});

// Example: GET /search/movie?query=avengers
app.get("/search/:type", async (req, res) => {
  try {
    const { type } = req.params;
    const { query } = req.query;
    const response = await axios.get(`${TMDB_BASE_URL}/search/${type}`, {
      params: { api_key: process.env.TMDB_API_KEY, query }
    });
    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`TMDb proxy server running on port ${process.env.PORT}`);
});
