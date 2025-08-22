import { useEffect, useRef } from "react";

export default function useInfiniteScroll(onLoadMore, canLoadMore = true) {
  const ref = useRef(null);
  useEffect(() => {
    if (!canLoadMore) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) onLoadMore();
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, [onLoadMore, canLoadMore]);
  return ref;
}
