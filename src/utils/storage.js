const KEY = "mf_favs";

export const getFavs = () => JSON.parse(localStorage.getItem(KEY) || "[]");
export const setFavs = (arr) => localStorage.setItem(KEY, JSON.stringify(arr));

export const upsertFav = (item) => {
  const current = getFavs();
  const map = new Map(current.map(i => [i.id, i]));
  map.set(item.id, item);
  setFavs([...map.values()]);
};

export const removeFav = (id) => setFavs(getFavs().filter(i => i.id !== id));
export const clearFavs = () => setFavs([]);
