import styled, { css } from "styled-components";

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

export const List = styled.div`
  display: flex;
  flex-direction: column;
`;

export const EmptyState = styled.p`
  padding: 32px 18px;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 12px;
  line-height: 1.6;
  text-align: center;
`;

export const ReplayRow = styled.article`
  display: grid;
  grid-template-columns: minmax(220px, 1.4fr) minmax(140px, 0.8fr) minmax(160px, 0.9fr) auto;
  align-items: center;
  gap: 16px;

  padding: 16px 18px;

  & + & {
    border-top: 2px solid ${({ theme }) => theme.colors.border.muted};
  }

  @media screen and (max-width: 1100px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
  }

  @media screen and (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const ReplayMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  min-width: 0;
`;

export const ReplayId = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 14px;
  letter-spacing: 0.04em;
`;

export const ReplayUrl = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 11px;
  line-height: 1.5;

  @media screen and (max-width: 1100px) {
    white-space: normal;
    word-break: break-all;
  }
`;

export const InfoColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  min-width: 0;
`;

export const InfoLabel = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

interface InterfaceStatusValueProps {
  $tone: "success" | "warning" | "danger" | "muted";
}

export const StatusValue = styled.span<InterfaceStatusValueProps>`
  display: inline-flex;
  align-items: center;
  gap: 8px;

  min-width: 0;

  color: ${({ theme, $tone }) => {
    if ($tone === "success") return theme.colors.semantic.success;
    if ($tone === "warning") return theme.colors.semantic.warning;
    if ($tone === "danger") return theme.colors.semantic.danger;
    return theme.colors.text.secondary;
  }};

  font-size: 12px;
  letter-spacing: 0.03em;

  svg {
    flex-shrink: 0;
  }
`;

export const StatusText = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;

  @media screen and (max-width: 1100px) {
    justify-content: flex-start;
  }
`;

interface InterfaceActionButtonProps {
  $variant?: "normal" | "danger";
}

export const ActionButton = styled.button<InterfaceActionButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  padding: 7px 10px;

  border: 2px solid;
  border-radius: ${({ theme }) => theme.radii.small};

  background: transparent;

  font-family: inherit;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }

  ${({ theme, $variant = "normal" }) =>
    $variant === "danger"
      ? css`
          border-color: ${theme.colors.semantic.danger};

          background: transparent;
          color: ${theme.colors.semantic.danger};

          &:hover {
            background: rgba(248, 81, 73, 0.12);
            box-shadow: 0 0 12px rgba(248, 81, 73, 0.18);
          }

          &:active {
            background: rgba(248, 81, 73, 0.2);
          }
        `
      : css`
          border-color: ${theme.colors.border.default};

          background: ${theme.colors.background.surface};
          color: ${theme.colors.text.primary};

          &:hover {
            border-color: ${theme.colors.accent.default};

            background: ${theme.colors.accent.muted};
            box-shadow: 0 0 12px ${theme.colors.accent.glowSoft};
          }

          &:active {
            background: ${theme.colors.background.elevated};
          }
        `}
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
