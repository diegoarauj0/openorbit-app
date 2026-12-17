import { styled } from "styled-components";

const BaseButton = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};
  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.strong};
  border-radius: ${({ theme }) => theme.radii.small};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  font-weight: 800;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["4x"]};
  text-align: left;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  &::before {
    content: "> ";
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: ${({ theme }) => theme.sizing["1x"]};
  }
`;

export const PrimaryButton = styled(BaseButton)`
  border-color: ${({ theme }) => theme.colors.primary.border};
  background: ${({ theme }) => theme.colors.primary.default};
  color: ${({ theme }) => theme.colors.primary.text};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.hover};
  }

  &:active {
    background: ${({ theme }) => theme.colors.primary.active};
  }
`;

export const SecondaryButton = styled(BaseButton)`
  border-color: ${({ theme }) => theme.colors.border.default};
  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent.default};
    background: ${({ theme }) => theme.colors.accent.muted};
    color: ${({ theme }) => theme.colors.text.primary};
    box-shadow: 0 0 ${({ theme }) => theme.sizing["5x"]} ${({ theme }) => theme.colors.accent.glow};
  }

  &:active {
    background: ${({ theme }) => theme.colors.background.elevated};
  }
`;
