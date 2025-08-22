import styled from "styled-components";

const Wrap = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  align-items: stretch; /* карточки растягиваются по высоте строки */
`;

export default function Grid({ children }) {
  return <Wrap>{children}</Wrap>;
}