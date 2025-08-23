import styled from "styled-components";

const Wrap = styled.div`
  position: relative;
  display: inline-block;

  &::after {
    content: "";
    position: absolute;
    right: 12px;
    top: 50%;
    width: 0; height: 0;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 6px solid #9aa0a6;
    transform: translateY(-50%);
    pointer-events: none;
  }
`;

const Select = styled.select`
  appearance: none; -webkit-appearance: none; -moz-appearance: none;
  background: #141518; color: #e8eaed;
  border: 1px solid #2a2c31; border-radius: 999px;
  padding: 10px 40px 10px 14px; line-height: 1; font-weight: 600;
  outline: none; transition: border-color .2s, box-shadow .2s, background .2s;
  &:focus { border-color:#3b82f6; box-shadow:0 0 0 3px rgba(59,130,246,.25); background:#15171b; }
  &:hover { border-color:#343840; }
  &::-ms-expand { display:none; }
  @media (max-width:420px){ padding:8px 36px 8px 12px; }
`;

export default function YearFilter({ value = "", onChange, from = 1970, to = new Date().getFullYear() }) {
  const years = [];
  for (let y = to; y >= from; y--) years.push(y);
  return (
    <Wrap>
      <Select value={value} onChange={(e)=>onChange?.(e.target.value)}>
        <option value="">All years</option>
        {years.map(y => <option key={y} value={y}>{y}</option>)}
      </Select>
    </Wrap>
  );
}
