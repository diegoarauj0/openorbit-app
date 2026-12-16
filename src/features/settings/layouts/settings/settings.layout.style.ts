import { styled } from "styled-components";

export const SettingsLayout = styled.main<{ $outletIsNull: boolean }>`
  display: grid;
  grid-template-columns: ${({ $outletIsNull }) => ($outletIsNull ? "1fr" : "360px 1fr")};
  grid-template-rows: auto;

  width: 100%;
  max-height: 100vh;

  overflow-y: auto;

  @media screen and (max-width: 1060px) {
    grid-template-columns: 1fr;
  }
`;

export const DetailPane = styled.section<{ $outletIsNull: boolean }>`
  display: ${({ $outletIsNull }) => ($outletIsNull ? "none" : "flex")};
  flex-direction: column;
  flex: 1;

  width: 100%;
  min-width: 0;
  min-height: 0;

  background: ${({ theme }) => theme.colors.background.canvas};
`;
