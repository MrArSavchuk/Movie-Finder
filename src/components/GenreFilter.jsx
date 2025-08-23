// src/components/GenreFilter.jsx
import styled from "styled-components";

const Wrap = styled.div`
  position: relative;
  display: inline-block;

  /* своя стрелка */
  &::after {
    content: "";
    position: absolute;
    right: 12px;
    top: 50%;
    width: 0;
    height: 0;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 6px solid #9aa0a6;
    transform: translateY(-50%);
    pointer-events: none;
  }
`;

const Select = styled.select`
  appearance: none;           /* убираем нативную стрелку */
  -webkit-appearance: none;
  -moz-appearance: none;

  background: #141518;
  color: #e8eaed;

  border: 1px solid #2a2c31;
  border-radius: 999px;
  padding: 10px 40px 10px 14px; /* запас под нашу стрелку справа */
  line-height: 1;
  font-weight: 600;

  outline: none;               /* гасим синий дефолтный outline */
  transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;

  /* аккуратный фокус вместо “некрасивого” выделения */
  &:focus {
    border-color: #3b82f6;                         /* голубая рамка */
    box-shadow: 0 0 0 3px rgba(59,130,246,.25);    /* мягкое свечение */
    background: #15171b;
  }

  &:hover {
    border-color: #343840;
  }

  /* прячем стрелку IE/Edge Legacy */
  &::-ms-expand { display: none; }

  /* на очень узких экранах уменьшим паддинги */
  @media (max-width: 420px) {
    padding: 8px 36px 8px 12px;
  }
`;

export default function GenreFilter({ genres = [], value = "", onChange }) {
  return (
    <Wrap>
      <Select value={value} onChange={(e) => onChange?.(e.target.value)}>
        <option value="">All genres</option>
        {genres.map(g => (
          <option key={g.id} value={g.id}>{g.name}</option>
        ))}
      </Select>
    </Wrap>
  );
}
