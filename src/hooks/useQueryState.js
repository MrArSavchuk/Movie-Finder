import { useEffect, useState } from "react";

export default function useQueryState(key, initial = "") {
  const params = new URLSearchParams(window.location.search);
  const [value, setValue] = useState(params.get(key) ?? initial);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (value) p.set(key, value); else p.delete(key);
    window.history.replaceState(null, "", `?${p.toString()}`);
  }, [key, value]);

  return [value, setValue];
}
