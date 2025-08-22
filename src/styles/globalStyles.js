import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  :root { color-scheme: light dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial;
    background: #0f0f10;
    color: #f2f2f2;
  }
  a { color: inherit; text-decoration: none; }
  button {
    cursor: pointer;
    border-radius: 12px;
    border: 1px solid #2a2b2f;
    background: #191a1d;
    color: #fff;
    padding: 8px 12px;
  }
  button:hover { filter: brightness(1.1); }
`;

export default GlobalStyles;
