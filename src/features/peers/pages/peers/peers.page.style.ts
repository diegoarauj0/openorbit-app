import { styled } from "styled-components";

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["5x"]};

  width: 100%;
  height: 100%;
  min-height: 0;
  padding: ${({ theme }) => theme.sizing["6x"]};

  overflow: hidden;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: ${({ theme }) => theme.sizing["6x"]} ${({ theme }) => theme.sizing["4x"]};
  }
`;

interface InterfaceHiddenOnMobileProps {
  $isHiddenOnMobile: boolean;
}

export const Header = styled.header<InterfaceHiddenOnMobileProps>`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-shrink: 0;
  gap: ${({ theme }) => theme.sizing["4x"]};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: ${({ $isHiddenOnMobile }) => ($isHiddenOnMobile ? "none" : "flex")};
  }

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};

  min-width: 0;
`;

export const HeaderControl = styled.div`
  flex-shrink: 0;
  width: ${({ theme }) => theme.sizing["105x"]};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
  }
`;

export const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.large};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["6x"]};
  text-transform: uppercase;
`;

export const Description = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.5;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

interface InterfaceContentGridProps {
  $hasSelection: boolean;
}

export const ContentGrid = styled.div<InterfaceContentGridProps>`
  display: grid;
  flex: 1;
  grid-template-columns: ${({ $hasSelection, theme }) =>
    $hasSelection
      ? `minmax(0, 1fr) minmax(${theme.sizing["80x"]}, ${theme.sizing["105x"]})`
      : "minmax(0, 1fr)"};
  grid-auto-rows: minmax(0, 1fr);
  align-items: stretch;
  gap: ${({ theme }) => theme.sizing["5x"]};

  min-width: 0;
  min-height: 0;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ListPane = styled.div<InterfaceHiddenOnMobileProps>`
  display: flex;
  flex-direction: column;

  min-width: 0;
  min-height: 0;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: ${({ $isHiddenOnMobile }) => ($isHiddenOnMobile ? "none" : "flex")};
  }
`;

export const DetailsPane = styled.div`
  display: flex;
  flex-direction: column;

  min-width: 0;
  min-height: 0;
`;
