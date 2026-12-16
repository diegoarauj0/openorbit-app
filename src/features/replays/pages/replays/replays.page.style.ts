import { styled } from "styled-components";

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  gap: 20px;

  width: 100%;
  max-height: 100vh;
  padding: 24px;

  overflow-y: auto;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: 1060px) {
    padding: 24px 16px;
  }
`;

export const Header = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;

  @media screen and (max-width: 760px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 20px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const Description = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 12px;
  line-height: 1.5;
  letter-spacing: 0.04em;
`;

export const Section = styled.section`
  display: flex;
  flex-direction: column;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const SectionHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  padding: 14px 18px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};
`;

export const SectionTitle = styled.h2`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const SectionBadge = styled.span`
  padding: 3px 8px;

  border: 2px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

export const AddButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 14px 20px;

  border: 2px solid ${({ theme }) => theme.colors.accent.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.accent.muted};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: inherit;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accent.active};
    box-shadow: 0 0 16px ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &:active {
    background: ${({ theme }) => theme.colors.accent.muted};
  }

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }
`;
