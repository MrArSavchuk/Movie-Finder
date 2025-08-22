import styled from "styled-components";
import { IMG } from "../utils/data";
import { upsertFav } from "../utils/storage";

const Card = styled.article`
  background:#191a1d; border-radius:${p=>p.theme.radius}; overflow:hidden;
  border:1px solid #232427;
`;
const Poster = styled.img`width:100%; display:block; aspect-ratio:2/3; object-fit:cover;`;
const Box = styled.div`padding:12px; display:grid; gap:6px;`;
const Row = styled.div`display:flex; justify-content:space-between; align-items:center;`;

export default function MovieCard({ item, onDelete }) {
  const title = item.title || item.name;
  const img = item.poster_path ? `${IMG.base}${IMG.poster}${item.poster_path}` : "/placeholder.jpg";

  return (
    <Card>
      <Poster src={img} alt={title} loading="lazy" />
      <Box>
        <Row><strong>{title}</strong><small>⭐ {item.vote_average?.toFixed(1) ?? "-"}</small></Row>
        <div style={{display:"flex", gap:8}}>
          <button onClick={()=>upsertFav(item)}>Save</button>
          <button onClick={()=>onDelete?.(item.id)}>Delete</button>
        </div>
      </Box>
    </Card>
  );
}
