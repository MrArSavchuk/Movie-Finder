export default function InfiniteScrollSentinel({ refCb }) {
  return <div ref={refCb} style={{height: 1}} aria-hidden="true" />;
}
