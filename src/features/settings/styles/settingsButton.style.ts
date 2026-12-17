import { styled, css } from "styled-components";

interface InterfaceSettingsButtonProps {
  $variant?: "normal" | "danger";
}

const ButtonDangerCss = css`
  border-color: ${({ theme }) => theme.colors.semantic.danger};
  color: ${({ theme }) => theme.colors.semantic.danger};

  &:hover:not(:disabled) {
    background: rgba(248, 81, 73, 0.12);
    box-shadow: 0 0 ${({ theme }) => theme.sizing["3x"]} rgba(248, 81, 73, 0.18);
  }

  &:active:not(:disabled) {
    background: rgba(248, 81, 73, 0.2);
  }
`;

const ButtonNormalCss = css`
  border-color: ${({ theme }) => theme.colors.border.default};
  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.primary};

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.accent.default};
    background: ${({ theme }) => theme.colors.accent.muted};
    box-shadow: 0 0 ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &:active:not(:disabled) {
    background: ${({ theme }) => theme.colors.background.elevated};
  }
`;

export const SettingsButton = styled.button<InterfaceSettingsButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.sizing["2x"]};

  padding: ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["4x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid;
  border-radius: ${({ theme }) => theme.radii.small};

  background: transparent;

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
  text-transform: uppercase;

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

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${({ $variant = "normal" }) => ($variant === "danger" ? ButtonDangerCss : ButtonNormalCss)}
`;
