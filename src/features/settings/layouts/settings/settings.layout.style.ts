import styled from "styled-components";

export const SettingsLayout = styled.main`
  max-height: 100vh;
  width: 100%;

  overflow-y: auto;

  display: grid;
  grid-template-columns: 360px auto;
  grid-template-rows: auto;

  @media screen and (max-width: 1060px) {
    grid-template-columns: 230px auto;
  }

  @media screen and (max-width: 900px) {
    grid-template-columns: 90px auto;
  }
`;

export const DetailPane = styled.section`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  background: ${({ theme }) => theme.colors.background.canvas};
`;
