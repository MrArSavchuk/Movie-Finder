import { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import YearFilter from "../components/YearFilter";
import Grid from "../components/Grid";
import MovieCard from "../components/MovieCard";
import RandomSurprise from "../components/RandomSurprise";

import { discoverMovie, searchMulti } from "../api/tmdb";
import useQueryState from "../hooks/useQueryState";
import useColumns from "../hooks/useColumns";

// Локальные жанры (как было)
const genres = [
  { id: 28, name: "Action" }, { id: 12, name: "Adventure" }, { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" }, { id: 80, name: "Crime" }, { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" }, { id: 10751, name: "Family" }, { id: 14, name: "Fantasy" },
  { id: 27, name: "Horror" }, { id: 9648, name: "Mystery" }, { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" }, { id: 53, name: "Thriller" }
];

const BtnWrap = styled.div`
  display: flex;
  justify-content: center;
  margin: 20px 0 32px;
`;

const LoadBtn = styled.button`
  padding: 12px 18px;
  border-radius: 999px;
  border: 1px solid #2a2c31;
  background: #1a1b1f;
  color: #e8eaed;
  font-weight: 700;
  cursor: pointer;
  transition: background .2s, border-color .2s, transform .05s;
  &:hover { background:#1d1f24; border-color:#343840; }
  &:active { transform: translateY(1px); }
  &:disabled { opacity:.6; cursor:not-allowed; }
`;

export default function Home() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [q, setQ] = useQueryState("q", "");
  const [genre, setGenre] = useQueryState("genre", "");
  const [year, setYear] = useQueryState("year", "");

  // ► новая логика «пачек»
  const cols = useColumns();       // кол-во колонок по ширине
  const ROWS_PER_CHUNK = 3;        // три полных ряда
  const [chunks, setChunks] = useState(1); // сколько «пачек» уже показано

  // при смене фильтров/поиска — сброс списка, номера страницы, ошибок и количества «пачек»
  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
    setError(null);
    setChunks(1);
  }, [q, genre, year]);

  const load = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setError(null);
    try {
      if (q) {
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
          ? "TMDB rejected the request (401). Check your API key in Netlify Environment variables and redeploy."
          : "Failed to load data. Please try again.";
      setError(msg);
      setHasMore(false);
      // eslint-disable-next-line no-console
      console.error("[Load error]", e);
    } finally {
      setLoading(false);
    }
  }, [q, genre, year, page, hasMore, loading]);

  // автозагрузка первой страницы при пустом списке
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

  // ► считаем сколько карточек показывать: (колонки × 3 ряда × пачки)
  const visibleCount = Math.max(cols, cols * ROWS_PER_CHUNK * chunks);
  const visibleItems = items.slice(0, visibleCount);

  // ► обработчик кнопки «Load more»
  const handleLoadMore = async () => {
    const nextVisible = cols * ROWS_PER_CHUNK * (chunks + 1);

    // если карточек уже хватает для следующей «пачки» — просто увеличиваем счётчик
    if (items.length >= nextVisible) {
      setChunks(c => c + 1);
      return;
    }

    // иначе сначала догружаем страницу, потом показываем
    if (hasMore && !loading) {
      await load();
      setChunks(c => c + 1);
    }
  };

  const showLoadMore =
    (items.length > visibleItems.length) || hasMore; // есть что показать/дозагрузить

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
          {visibleItems.map(it => (
            <MovieCard key={`${it.media_type || "m"}-${it.id}`} item={it} />
          ))}
        </Grid>

        {showLoadMore && (
          <BtnWrap>
            <LoadBtn onClick={handleLoadMore} disabled={loading}>
              {loading ? "Loading…" : "Load more"}
            </LoadBtn>
          </BtnWrap>
        )}
      </div>
    </>
  );
}
