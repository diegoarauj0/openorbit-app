import { styled } from "styled-components";

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["5x"]};

  width: 100%;
  max-height: 100vh;
  padding: ${({ theme }) => theme.sizing["6x"]};

  overflow-y: auto;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: ${({ theme }) => theme.sizing["6x"]} ${({ theme }) => theme.sizing["4x"]};
  }
`;

export const Header = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.sizing["4x"]};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};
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

export const Section = styled.section`
  display: flex;
  flex-direction: column;

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const SectionHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.sizing["3x"]};

  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};

  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
`;

export const SectionTitle = styled.h2`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["6x"]};
  text-transform: uppercase;
`;

export const SectionBadge = styled.span`
  padding: ${({ theme }) => theme.sizing["1x"]} ${({ theme }) => theme.sizing["2x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
  text-transform: uppercase;
`;

export const AddButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.accent.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.accent.muted};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["5x"]};
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accent.active};
    box-shadow: 0 0 ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &:active {
    background: ${({ theme }) => theme.colors.accent.muted};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }
`;
