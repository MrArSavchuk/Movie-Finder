import styled from "styled-components";

const Bar = styled.header`
  position: sticky; top: 0; z-index: 10;
  backdrop-filter: blur(10px);
  background: rgba(15,16,17,0.7);
  border-bottom: 1px solid #232427;
  padding: 12px 20px; display: flex; gap: 16px; align-items: center;
`;

const Nav = styled.nav`
  margin-left: auto; display: flex; gap: 10px;
  a, button { padding: 8px 10px; border-radius: 10px; }
`;

export default function Header({ children }) {
  return (
    <Bar>
      <h1 style={{margin:0, fontSize:20}}>🎬 Movie Finder</h1>
      {children}
      <Nav>
        <a href="#/home">Home</a>
        <a href="#/favorites">Favorites</a>
      </Nav>
    </Bar>
  );
}
