export default function SortSelect({ value, onChange }) {
  return (
    <select value={value} onChange={(e)=>onChange(e.target.value)}>
      <option value="popularity.desc">Popular</option>
      <option value="vote_average.desc">Top rated</option>
      <option value="random">Random</option>
    </select>
  );
}
