import { styled, css } from "styled-components";

export const ReplayItem = styled.article`
  display: grid;
  grid-template-columns: minmax(${({ theme }) => theme.sizing["55x"]}, 1.4fr) minmax(${({ theme }) => theme.sizing["35x"]}, 0.8fr) minmax(${({ theme }) => theme.sizing["40x"]}, 0.9fr) auto;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["4x"]};

  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};

  & + & {
    border-top: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};
  }

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.wide}) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
  }

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.compact}) {
    grid-template-columns: 1fr;
  }
`;

export const ReplayMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};

  min-width: 0;
`;

export const ReplayId = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.base};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const ReplayUrl = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.5;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.wide}) {
    white-space: normal;
    word-break: break-all;
  }
`;

export const ServerInfoList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.sizing["1x"]} ${({ theme }) => theme.sizing["3x"]};

  margin-top: ${({ theme }) => theme.sizing["1x"]};
`;

export const ServerInfoItem = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: ${({ theme }) => theme.sizing["1x"]};

  min-width: 0;
`;

export const ServerInfoLabel = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
`;

export const ServerInfoValue = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  white-space: nowrap;
`;

export const InfoColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["2x"]};

  min-width: 0;
`;

export const InfoLabel = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
  text-transform: uppercase;
`;

interface InterfaceStatusValueProps {
  $tone: "success" | "warning" | "danger" | "muted";
}

export const StatusValue = styled.span<InterfaceStatusValueProps>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["2x"]};

  min-width: 0;

  color: ${({ theme, $tone }) => {
    return (theme.colors.semantic as Record<string, string>)[$tone] ?? theme.colors.text.secondary;
  }};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};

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
  gap: ${({ theme }) => theme.sizing["2x"]};
  flex-wrap: wrap;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.wide}) {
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
  gap: ${({ theme }) => theme.sizing["2x"]};

  padding: ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid;
  border-radius: ${({ theme }) => theme.radii.small};

  background: transparent;

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
  text-transform: uppercase;
  white-space: nowrap;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }

  ${({ theme, $variant = "normal" }) =>
    $variant === "danger"
      ? css`
          border-color: ${theme.colors.semantic.danger};

          background: transparent;
          color: ${theme.colors.semantic.danger};

          &:hover {
            background: rgba(248, 81, 73, 0.12);
            box-shadow: 0 0 ${theme.sizing["3x"]} rgba(248, 81, 73, 0.18);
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
            box-shadow: 0 0 ${theme.sizing["3x"]} ${theme.colors.accent.glowSoft};
          }

          &:active {
            background: ${theme.colors.background.elevated};
          }
        `}
`;
