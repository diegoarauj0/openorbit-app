import { styled } from "styled-components";

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  padding: 0;

  overflow: hidden;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: 0;
  }
`;

interface InterfaceChatLayoutProps {
  $hasSelection: boolean;
}

export const ChatLayout = styled.div<InterfaceChatLayoutProps>`
  display: grid;
  grid-template-columns: ${({ theme }) => theme.sizing["90x"]} minmax(0, 1fr);
  flex: 1;

  min-width: 0;
  min-height: 0;

  overflow: hidden;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
