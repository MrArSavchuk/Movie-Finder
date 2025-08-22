import { useEffect, useState } from "react";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

// Simple hash-based routing for two pages
export default function App() {
  const [route, setRoute] = useState(window.location.hash || "#/home");

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || "#/home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return route === "#/favorites" ? <Favorites /> : <Home />;
}
