import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import YearFilter from "../components/YearFilter";
import Grid from "../components/Grid";
import MovieCard from "../components/MovieCard";
import InfiniteScrollSentinel from "../components/InfiniteScrollSentinel";
import RandomSurprise from "../components/RandomSurprise";

import { discoverMovie, searchMulti } from "../api/tmdb";
import useQueryState from "../hooks/useQueryState";

// Локальный список жанров (можно вынести в data.js)
const genres = [
  { id: 28, name: "Action" }, { id: 12, name: "Adventure" }, { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" }, { id: 80, name: "Crime" }, { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" }, { id: 10751, name: "Family" }, { id: 14, name: "Fantasy" },
  { id: 27, name: "Horror" }, { id: 9648, name: "Mystery" }, { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" }, { id: 53, name: "Thriller" }
];

export default function Home() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [q, setQ] = useQueryState("q", "");
  const [genre, setGenre] = useQueryState("genre", "");
  const [year, setYear] = useQueryState("year", "");

  // Сброс списка при изменении фильтров/поиска
  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
    setError(null);
  }, [q, genre, year]);

  const load = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setError(null);
    try {
      if (q) {
        // Поиск
        const res = await searchMulti(q, page);
        let newItems = (res.data?.results || []).filter(x => x.media_type !== "person");
        if (year) {
          newItems = newItems.filter(x => {
            const d = x.release_date || x.first_air_date || "";
            return typeof d === "string" && d.startsWith(String(year));
          });
        }
        setItems(prev => [...prev, ...newItems]);
        setHasMore(page < (res.data?.total_pages || 1));
        setPage(p => p + 1);
      } else {
        // Discover + год + жанр
        const res = await discoverMovie(
          page,
          genre || undefined,
          "popularity.desc",
          0,
          year || undefined
        );
        const newItems = (res.data?.results || []).filter(x => x.media_type !== "person");
        setItems(prev => [...prev, ...newItems]);
        setHasMore(page < (res.data?.total_pages || 1));
        setPage(p => p + 1);
      }
    } catch (e) {
      const code = e?.response?.status;
      const msg =
        code === 401
          ? "TMDB rejected the request (401). Check your API key in .env and restart the dev server."
          : "Failed to load data. Please try again.";
      setError(msg);
      setHasMore(false);
      // eslint-disable-next-line no-console
      console.error("[Load error]", e);
    } finally {
      setLoading(false);
    }
  }, [q, genre, year, page, hasMore, loading]);

  // Автозагрузка первой страницы, если список пуст
  useEffect(() => {
    if (!loading && hasMore && items.length === 0) {
      load();
    }
  }, [items.length, hasMore, loading, load]);

  const onClearAll = useCallback(() => {
    setQ("");
    setGenre("");
    setYear("");
  }, [setQ, setGenre, setYear]);

  const headerRight = useMemo(
    () => (
      <>
        <SearchBar value={q} onChange={setQ} onSubmit={() => {}} />
        <GenreFilter genres={genres} value={genre || ""} onChange={setGenre} />
        <YearFilter value={year || ""} onChange={setYear} />
        <button onClick={onClearAll}>Clear all</button>
      </>
    ),
    [q, genre, year, setQ, setGenre, setYear, onClearAll]
  );

  return (
    <>
      <Header>{headerRight}</Header>

      <div style={{ padding: "16px 20px" }}>
        {error && (
          <div
            style={{
              background: "#241f1f",
              border: "1px solid #3a2b2b",
              color: "#f3bcbc",
              padding: "12px 14px",
              borderRadius: 12,
              marginBottom: 14
            }}
          >
            <div style={{ marginBottom: 8 }}>{error}</div>
            <button onClick={() => load()} style={{ padding: "6px 10px", borderRadius: 8 }}>
              Retry
            </button>
          </div>
        )}

        <RandomSurprise />

        <Grid>
          {items.map(it => (
            <MovieCard key={`${it.media_type || "m"}-${it.id}`} item={it} />
          ))}
        </Grid>

        <InfiniteScrollSentinel onVisible={load} hasMore={hasMore} loading={loading} />
      </div>
    </>
  );
}
