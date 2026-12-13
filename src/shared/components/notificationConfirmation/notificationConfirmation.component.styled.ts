import { styled } from "styled-components";

export const Content = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 14px;

  min-width: 0;
`;

export const Message = styled.p`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 12px;
  line-height: 1.55;
  letter-spacing: 0.03em;
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

export const ActionButton = styled.button<{ $variant: "accept" | "reject" }>`
  flex: 1;

  padding: 10px 12px;

  border: 2px solid
    ${({ $variant, theme }) => ($variant === "accept" ? theme.colors.primary.border : theme.colors.border.default)};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ $variant, theme }) =>
    $variant === "accept" ? theme.colors.primary.default : theme.colors.background.surface};
  color: ${({ $variant, theme }) => ($variant === "accept" ? theme.colors.primary.text : theme.colors.text.secondary)};

  font-family: inherit;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    border-color: ${({ $variant, theme }) =>
      $variant === "accept" ? theme.colors.primary.border : theme.colors.accent.default};
    background: ${({ $variant, theme }) =>
      $variant === "accept" ? theme.colors.primary.hover : theme.colors.accent.muted};
    color: ${({ $variant, theme }) => ($variant === "accept" ? theme.colors.primary.text : theme.colors.text.primary)};
  }

  &:active {
    background: ${({ $variant, theme }) =>
      $variant === "accept" ? theme.colors.primary.active : theme.colors.background.elevated};
  }

  &:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }
`;
