import { styled } from "styled-components";

export const MainLayout = styled.main`
  display: grid;
  grid-template-columns: ${({ theme }) => theme.sizing["23x"]} auto;
  grid-template-rows: auto;

  width: 100vw;
  height: 100vh;
  max-height: 100vh;

  overflow-y: hidden;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: auto;
    grid-template-rows: minmax(0, 1fr) auto;
  }
`;
