import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  @font-face {
    font-family: "Departure Mono";
    src: url("/fonts/departureMono/DepartureMonoNerdFontMono-Regular.otf") format("opentype");
    font-style: normal;
    font-weight: 400;
    font-display: swap;
  }

  :root {
    color-scheme: ${({ theme }) => theme.mode};
  }

  * {
    box-sizing: border-box;
    padding: 0px;
    margin: 0px;
  }

  body {
    font-family: ${({ theme }) => theme.typography.fontFamily};
    background-color: ${({ theme }) => theme.colors.background.canvas};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  ::selection {
    background: ${({ theme }) => theme.colors.accent.glow};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;
