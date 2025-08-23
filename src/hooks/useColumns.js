import { useEffect, useState } from "react";

export default function useColumns() {
  const getCols = () => {
    const w = typeof window === "undefined" ? 1280 : window.innerWidth;
    if (w < 560) return 1;
    if (w < 768) return 2;
    if (w < 1024) return 3;
    if (w < 1300) return 4;
    if (w < 1600) return 5;
    return 6; 
  };

  const [cols, setCols] = useState(getCols());
  useEffect(() => {
    const onResize = () => setCols(getCols());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return cols;
}