import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: { language: "en-US" }
});

api.interceptors.request.use((config) => {
  const key = process.env.REACT_APP_TMDB_API_KEY;
  if (!key) throw new Error("Missing REACT_APP_TMDB_API_KEY");
  config.params = { ...config.params, api_key: key };
  return config;
});

export const searchMulti = (query, page = 1) =>
  api.get("/search/multi", { params: { query, page, include_adult: false } });

export const discoverMovie = (page = 1, with_genres, sort_by = "popularity.desc", vote_count_gte = 0) =>
  api.get("/discover/movie", {
    params: {
      page,
      with_genres,
      sort_by,
      "vote_count.gte": vote_count_gte
    }
  });

export const discoverTV = (page = 1, with_genres) =>
  api.get("/discover/tv", { params: { sort_by: "popularity.desc", page, with_genres } });

export const getTrending = (type = "all", window = "week", page = 1) =>
  api.get(`/trending/${type}/${window}`, { params: { page } });

export const getGenres = async () => {
  const [m, t] = await Promise.all([
    api.get("/genre/movie/list"),
    api.get("/genre/tv/list"),
  ]);
  return { movie: m.data.genres, tv: t.data.genres };
};

