import styled from "styled-components";

export const MainLayout = styled.main`
  display: grid;
  grid-template-columns: 90px auto;
  grid-template-rows: auto;

  overflow-y: hidden;

  max-height: 100vh;
  height: 100vh;
  width: 100vw;

  @media screen and (max-width: 1060px) {
    grid-template-columns: auto;
    grid-template-rows: auto 90px;
  }

`;
