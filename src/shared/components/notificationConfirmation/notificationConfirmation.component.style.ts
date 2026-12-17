import { styled } from "styled-components";

export const Content = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["4x"]};

  min-width: 0;
`;

export const Message = styled.p`
  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.55;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.sizing["2x"]};
`;

export const ActionButton = styled.button<{ $variant: "accept" | "reject" }>`
  flex: 1;

  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid
    ${({ $variant, theme }) => ($variant === "accept" ? theme.colors.primary.border : theme.colors.border.default)};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ $variant, theme }) =>
    $variant === "accept" ? theme.colors.primary.default : theme.colors.background.surface};
  color: ${({ $variant, theme }) => ($variant === "accept" ? theme.colors.primary.text : theme.colors.text.secondary)};

  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 800;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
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
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.borderWidth.default};
  }
`;
