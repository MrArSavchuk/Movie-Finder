// src/api/tmdb.js
import axios from "axios";

const KEY = process.env.REACT_APP_TMDB_KEY?.trim();

if (!KEY) {
  // Поможет быстро понять, что ключ не подхватился
  // (после npm start сообщение будет в консоли)
  // eslint-disable-next-line no-console
  console.error("[TMDB] Missing REACT_APP_TMDB_KEY in .env");
}

// v4-токен примерно такой: eyJhbGciOiJIUzI1NiJ9...
const isV4Token = KEY && KEY.length > 40; // грубая, но рабочая эвристика

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: !isV4Token && KEY ? { api_key: KEY, language: "en-US" } : { language: "en-US" },
  headers: isV4Token ? { Authorization: `Bearer ${KEY}` } : {},
});

// --- API ---

export const searchMulti = (query, page = 1) =>
  api.get("/search/multi", { params: { query, page, include_adult: false } });

export const getTrending = (media = "all", window = "week", page = 1) =>
  api.get(`/trending/${media}/${window}`, { params: { page } });

export const discoverMovie = (
  page = 1,
  with_genres,
  sort_by = "popularity.desc",
  vote_count_gte = 0,
  year
) =>
  api.get("/discover/movie", {
    params: {
      page,
      with_genres,
      sort_by,
      "vote_count.gte": vote_count_gte,
      ...(year ? { primary_release_year: year } : {}),
    },
  });

export default api;
