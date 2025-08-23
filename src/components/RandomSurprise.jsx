import { useState, useEffect } from "react";
import styled from "styled-components";
import { getTrending } from "../api/tmdb";
import { IMG } from "../utils/data";
import { upsertFav, getFavs } from "../utils/storage";

const Wrap = styled.div`margin: 8px 0 4px;`;

const BigButton = styled.button`
  width: 100%; height: 260px; border-radius: 18px;
  border: 1px solid #2a2b2f;
  background: radial-gradient(120% 120% at 0% 0%, #1e232a 0%, #17191d 100%);
  color: #e8eaed; font-size: 22px; font-weight: 800; letter-spacing: .2px;
  cursor: pointer; transition: transform .15s ease, box-shadow .15s ease, background .2s ease;
  box-shadow: 0 10px 40px rgba(0,0,0,.25); display: grid; place-items: center; text-transform: uppercase;
  &:hover { transform: translateY(-2px); box-shadow: 0 16px 60px rgba(0,0,0,.35); }
  @media (min-width: 900px) { height: 320px; font-size: 26px; }
`;

const Backdrop = styled.div`
  position: fixed; inset: 0; z-index: 1000; background: rgba(0,0,0,0.65);
  display: ${p=>p.open ? "flex" : "none"}; align-items: center; justify-content: center; padding: 24px;
`;

const Dialog = styled.div`
  width: min(100%, 980px); max-height: min(92vh, 920px);
  background: #1b1d21; border: 1px solid #2a2c31; border-radius: 18px; overflow: hidden;
  box-shadow: 0 20px 80px rgba(0,0,0,.6); position: relative;
  display: grid; grid-template-columns: 360px 1fr;
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

const Poster = styled.img`
  width: 100%; height: 100%; object-fit: cover; background: #0f0f10; min-height: 320px;
`;

const Content = styled.div`
  padding: 20px; overflow: auto; display: grid; gap: 12px;
`;

const Actions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;  /* ровно две одинаковые кнопки */
  gap: 12px;
  margin-top: 8px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 44px;

  background: #22252b; border: 1px solid #2d3036; padding: 8px 12px; border-radius: 10px;
  cursor: pointer; color: #e8eaed; transition: all .2s ease;
  &:hover { background:#2e3238; transform: translateY(-1px); }
  &:active { transform: translateY(0); }
  &:disabled { opacity: .55; cursor: default; transform: none; }
`;

const Tip = styled.small`display:block; opacity:.6; margin-top:6px;`;

const imgSrc = (x) =>
  x?.backdrop_path ? `${IMG.base}${IMG.backdrop}${x.backdrop_path}`
  : x?.poster_path ? `${IMG.base}${IMG.poster}${x.poster_path}`
  : "/placeholder.jpg";

function tmdbUrl(item) {
  if (!item) return "#";
  const type = item.media_type === "tv" ? "tv" : "movie";
  return `https://www.themoviedb.org/${type}/${item.id}`;
}

export default function RandomSurprise() {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  useEffect(() => {
    if (!pick) { setSaved(false); return; }
    const exists = getFavs().some(f => f.id === pick.id);
    setSaved(exists);
  }, [pick]);

  async function surprise() {
    try {
      setLoading(true);
      const randomPage = Math.floor(Math.random() * 5) + 1;
      const res = await getTrending("all", "week", randomPage);
      const list = (res.data?.results || []).filter(x => x?.backdrop_path || x?.poster_path);
      if (!list.length) throw new Error("No candidates");
      const item = list[Math.floor(Math.random() * list.length)];
      setPick(item);
      setOpen(true);
    } catch {
      setPick(null);
      setOpen(false);
      alert("Couldn't fetch a random title right now. Try again.");
    } finally {
      setLoading(false);
    }
  }

  const title = pick?.title || pick?.name || "";

  const handleSave = () => { if (pick) { upsertFav(pick); setSaved(true); } };

  return (
    <Wrap>
      <BigButton onClick={surprise} disabled={loading}>
        {loading ? "Loading..." : "Random movie surprise"}
      </BigButton>

      <Backdrop open={open && !!pick} onClick={() => setOpen(false)}>
        {pick && (
          <Dialog onClick={(e)=>e.stopPropagation()}>
            <Poster
              src={imgSrc(pick)}
              alt={title}
              onError={(e)=>{ e.currentTarget.src="/placeholder.jpg"; }}
            />
            <Content>
              <h2 style={{margin:0}}>{title}</h2>
              <div style={{opacity:.85}}>
                Rating: <b>{pick?.vote_average ? Number(pick.vote_average).toFixed(1) : "-"}</b>
              </div>
              <p style={{margin:"4px 0 8px"}}>{pick?.overview || "No description available."}</p>

              <Actions>
                <Button onClick={handleSave} disabled={saved}>
                  {saved ? "Saved!" : "Save to favorites"}
                </Button>
                <Button as="a" href={tmdbUrl(pick)} target="_blank" rel="noreferrer">
                  Open on TMDB
                </Button>
              </Actions>
              <Tip>Tip: click outside or press Esc to close</Tip>
            </Content>
          </Dialog>
        )}
      </Backdrop>
    </Wrap>
  );
}
