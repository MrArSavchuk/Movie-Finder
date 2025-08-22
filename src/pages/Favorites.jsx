import { useEffect, useState } from "react";
import Header from "../components/Header";
import Grid from "../components/Grid";
import MovieCard from "../components/MovieCard";
import DeleteAllButton from "../components/DeleteAllButton";
import { getFavs, removeFav, clearFavs } from "../utils/storage";

export default function Favorites() {
  const [items, setItems] = useState([]);
  useEffect(() => setItems(getFavs()), []);
  const onDelete = (id) => { removeFav(id); setItems(getFavs()); };
  const onClear = () => { clearFavs(); setItems([]); };

  return (
    <>
      <Header><DeleteAllButton onClear={onClear}/></Header>
      <div style={{padding:"16px 20px"}}>
        <Grid>{items.map(i => <MovieCard key={i.id} item={i} onDelete={onDelete}/>)}</Grid>
      </div>
    </>
  );
}
