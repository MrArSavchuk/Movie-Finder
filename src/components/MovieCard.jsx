import { useEffect, useState } from "react";
import styled from "styled-components";
import { IMG } from "../utils/data";
import { upsertFav, getFavs } from "../utils/storage";

/* ---------- Card layout ---------- */
const Card = styled.article`
  background: #191a1d;
  border-radius: ${p => p.theme.radius};
  border: 1px solid #232427;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const Poster = styled.img`
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  cursor: pointer;
  display: block;
`;

const Box = styled.div`
  flex: 1;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 110px;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
`;

const TitleLink = styled.a`
  font-weight: 700;
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.25;
  &:hover { text-decoration: underline; }
`;

const Star = styled.small`
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #ffdf5d;
  margin-top: 2px;
`;

const Actions = styled.div`
  margin-top: auto;
  display: flex;
  gap: 8px;
`;

const Button = styled.button`
  /* одинаковые кнопки */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 44px;

  flex: 1;
  background: #22252b;
  border: 1px solid #2d3036;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #e8eaed;
  font-size: 0.95rem;
  text-align: center;
  &:hover { background:#2e3238; transform: translateY(-1px); }
  &:active { transform: translateY(0); }
  &:disabled { opacity:.55; cursor: default; transform: none; }
`;

/* ---------- Modal ---------- */
const Backdrop = styled.div`
  position: fixed; inset: 0; z-index: 1000;
  background: rgba(0,0,0,0.65);
  display: ${p=>p.open ? "flex" : "none"};
  align-items: center; justify-content: center;
  padding: 24px;
`;

const Dialog = styled.div`
  width: min(100%, 980px);
  max-height: min(92vh, 920px);
  background: #1b1d21;
  border: 1px solid #2a2c31;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 20px 80px rgba(0,0,0,.6);
  position: relative;
  display: grid;
  grid-template-columns: 360px 1fr;
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

const DialogPoster = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #0f0f10;
  min-height: 320px;
`;

const DialogContent = styled.div`
  padding: 20px;
  overflow: auto;
  display: grid;
  gap: 12px;
`;

const ModalActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr; /* две равные кнопки */
  gap: 12px;
  margin-top: 8px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr; /* в столбик на узких экранах */
  }
`;

const Tip = styled.small`
  display: block;
  opacity: .6;
  margin-top: 6px;
`;

/* ---------- Helpers ---------- */
function tmdbUrl(item) {
  const type = item.media_type === "tv" ? "tv" : "movie";
  return `https://www.themoviedb.org/${type}/${item.id}`;
}

export default function MovieCard({ item, onDelete }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const title = item.title || item.name || "Untitled";
  const poster = item.poster_path ? `${IMG.base}${IMG.poster}${item.poster_path}` : "/placeholder.jpg";
  const rating = Number(item.vote_average ?? 0);
  const overview = item.overview || "No description available.";

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const exists = getFavs().some(f => f.id === item.id);
    setSaved(exists);
  }, [item, open]);

  function handleSave() {
    upsertFav(item);
    setSaved(true);
  }

  return (
    <Card>
      <Poster
        src={poster}
        alt={title}
        loading="lazy"
        onError={(e) => { e.currentTarget.src = "/placeholder.jpg"; }}
        onClick={() => setOpen(true)}
      />

      <Box>
        <Row>
          <TitleLink href={tmdbUrl(item)} target="_blank" rel="noreferrer">
            {title}
          </TitleLink>
          <Star>⭐ {rating ? rating.toFixed(1) : "-"}</Star>
        </Row>

        <Actions>
          <Button onClick={() => upsertFav(item)} disabled={!!saved}>
            {saved ? "Saved!" : "Save"}
          </Button>
          <Button onClick={() => onDelete?.(item.id)}>Delete</Button>
        </Actions>
      </Box>

      {/* Modal */}
      <Backdrop open={open} onClick={() => setOpen(false)}>
        <Dialog onClick={(e)=>e.stopPropagation()}>
          <DialogPoster
            src={poster}
            alt={title}
            onError={(e)=>{ e.currentTarget.src="/placeholder.jpg"; }}
          />
          <DialogContent>
            <h2 style={{margin:0}}>{title}</h2>
            <div style={{opacity:.85}}>Rating: <b>{rating ? rating.toFixed(1) : "-"}</b></div>
            <p style={{margin:"4px 0 8px"}}>{overview}</p>

            <ModalActions>
              <Button onClick={handleSave} disabled={!!saved}>
                {saved ? "Saved!" : "Save to favorites"}
              </Button>
              <Button as="a" href={tmdbUrl(item)} target="_blank" rel="noreferrer">
                Open on TMDB
              </Button>
            </ModalActions>
            <Tip>Tip: click outside or press Esc to close</Tip>
          </DialogContent>
        </Dialog>
      </Backdrop>
    </Card>
  );
}
