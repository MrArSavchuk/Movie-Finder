import styled from "styled-components";

const Wrap = styled.div`display:flex; gap:8px; width:100%;`;
const Input = styled.input`
  flex:1; padding:10px 12px; border-radius:${p=>p.theme.radius};
  border:1px solid #2a2b2f; background:#191a1d; color:#fff;
`;
const Btn = styled.button`
  padding:10px 14px; border-radius:${p=>p.theme.radius}; border:0; cursor:pointer;
  background:${p=>p.theme.colors.accent}; color:#041018; font-weight:600;
`;

export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={(e)=>{e.preventDefault(); onSubmit?.();}} style={{flex:1}}>
      <Wrap>
        <Input placeholder="Search movies & TV..." value={value} onChange={(e)=>onChange(e.target.value)} />
        <Btn type="submit">Search</Btn>
      </Wrap>
    </form>
  );
}
