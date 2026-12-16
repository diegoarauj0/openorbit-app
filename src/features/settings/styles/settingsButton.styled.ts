import { styled, css } from "styled-components";

interface InterfaceSettingsButtonProps {
  $variant?: "normal" | "danger";
}

const ButtonDangerCss = css`
  border-color: ${({ theme }) => theme.colors.semantic.danger};
  color: ${({ theme }) => theme.colors.semantic.danger};

  &:hover:not(:disabled) {
    background: rgba(248, 81, 73, 0.12);
    box-shadow: 0 0 12px rgba(248, 81, 73, 0.18);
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
    box-shadow: 0 0 12px ${({ theme }) => theme.colors.accent.glowSoft};
  }

  &:active:not(:disabled) {
    background: ${({ theme }) => theme.colors.background.elevated};
  }
`;

export const SettingsButton = styled.button<InterfaceSettingsButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 8px 14px;

  border: 2px solid;
  border-radius: ${({ theme }) => theme.radii.small};

  background: transparent;

  font-family: inherit;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;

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

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${({ $variant = "normal" }) => ($variant === "danger" ? ButtonDangerCss : ButtonNormalCss)}
`;
