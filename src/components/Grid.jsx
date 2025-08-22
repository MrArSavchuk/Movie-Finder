import styled from "styled-components";
const Wrap = styled.div`
  display:grid; gap:16px;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
`;
export default function Grid({ children }) { return <Wrap>{children}</Wrap>; }
