// src/pages/Home.jsx
import { useEffect, useMemo, useState, useCallback } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import Grid from "../components/Grid";
import MovieCard from "../components/MovieCard";
import InfiniteScrollSentinel from "../components/InfiniteScrollSentinel";
import RandomSurprise from "../components/RandomSurprise";
import useInfiniteScroll from "../hooks/useInfiniteScroll";
import useQueryState from "../hooks/useQueryState";
import { searchMulti, discoverMovie, getGenres } from "../api/tmdb";
import { GENRES_FALLBACK } from "../utils/data";

export default function Home() {
  const [q, setQ] = useQueryState("q", "");
  const [genre, setGenre] = useQueryState("genre", "");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [genres, setGenres] = useState(GENRES_FALLBACK.movie);

  useEffect(() => {
    getGenres().then(g => setGenres(g.movie)).catch(() => {});
  }, []);

  // reset on q/genre change
  useEffect(() => {
    setPage(1);
    setItems([]);
    setHasMore(true);
  }, [q, genre]);

  const load = useCallback(async () => {
    let res;
    if (q) {
      res = await searchMulti(q, page);
    } else {
      res = await discoverMovie(page, genre || undefined, "popularity.desc");
    }
    const newItems = res.data.results.filter(x => x.media_type !== "person");
    setItems(prev => [...prev, ...newItems]);
    setHasMore(page < res.data.total_pages);
    setPage(p => p + 1);
  }, [q, genre, page]);

  const sentinelRef = useInfiniteScroll(load, hasMore);

  const onDeleteItem = (id) => setItems(prev => prev.filter(x => x.id !== id));
  const onClearAll = () => setItems([]);

  const headerRight = useMemo(() => (
    <>
      <SearchBar value={q} onChange={setQ} onSubmit={() => {}} />
      <GenreFilter genres={genres} value={genre || ""} onChange={setGenre} />
      <button onClick={onClearAll}>Clear all</button>
    </>
  ), [q, genre, genres, setQ, setGenre]);

  return (
    <>
      <Header>{headerRight}</Header>
      <div style={{ padding: "16px 20px", display: "grid", gap: 16 }}>
        <RandomSurprise />
        <Grid>
          {items.map(item => (
            <MovieCard
              key={`${item.media_type || "mv"}-${item.id}`}
              item={item}
              onDelete={onDeleteItem}
            />
          ))}
        </Grid>
        <InfiniteScrollSentinel refCb={sentinelRef} />
        {!hasMore && <p style={{ color: "#9aa0a6" }}>No more results.</p>}
      </div>
    </>
  );
}
