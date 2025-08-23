// src/pages/Favorites.jsx
import { useEffect, useState, useCallback } from "react";
import Header from "../components/Header";
import Grid from "../components/Grid";
import MovieCard from "../components/MovieCard";
import { getFavs, removeFav, clearFavs } from "../utils/storage";

export default function Favorites() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // грузим избранное из localStorage
    setItems(getFavs());
  }, []);

  const onDelete = useCallback((id) => {
    removeFav(id);
    setItems((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const onClearAll = () => {
    clearFavs();
    setItems([]);
  };

  const headerRight = (
    <>
      <button onClick={onClearAll}>Clear all</button>
    </>
  );

  return (
    <>
      <Header>{headerRight}</Header>
      <div style={{ padding: "16px 20px" }}>
        <Grid>
          {items.map((item) => (
            <MovieCard key={`fav-${item.id}`} item={item} onDelete={onDelete} />
          ))}
        </Grid>

        {items.length === 0 && (
          <p style={{ color: "#9aa0a6", marginTop: 16 }}>No favorites yet.</p>
        )}
      </div>
    </>
  );
}
