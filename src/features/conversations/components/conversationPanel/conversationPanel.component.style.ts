import { styled } from "styled-components";

interface InterfacePanelProps {
  $isHiddenOnMobile: boolean;
}

export const Panel = styled.section<InterfacePanelProps>`
  display: flex;
  flex-direction: column;

  min-width: 0;
  min-height: 0;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: ${({ $isHiddenOnMobile }) => ($isHiddenOnMobile ? "none" : "flex")};
  }
`;
