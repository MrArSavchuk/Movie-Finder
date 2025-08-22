import styled from "styled-components";

const Select = styled.select`
  padding:10px 12px; border-radius:${p=>p.theme.radius};
  border:1px solid #2a2b2f; background:#191a1d; color:#fff;
`;

export default function GenreFilter({ genres, value, onChange }) {
  return (
    <Select value={value ?? ""} onChange={(e)=>onChange(e.target.value || null)}>
      <option value="">All genres</option>
      {genres?.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
    </Select>
  );
}
