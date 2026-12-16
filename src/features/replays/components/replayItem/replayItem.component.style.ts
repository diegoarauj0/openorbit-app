import { styled, css } from "styled-components";

export const ReplayItem = styled.article`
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
