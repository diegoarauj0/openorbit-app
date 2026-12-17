import { styled } from "styled-components";

interface InterfaceItemButtonProps {
  $isSelected: boolean;
}

export const ItemButton = styled.button<InterfaceItemButtonProps>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  width: 100%;
  padding: ${({ theme }) => theme.sizing["4x"]} ${({ theme }) => theme.sizing["5x"]};

  border: 0;
  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme, $isSelected }) => ($isSelected ? theme.colors.accent.muted : "transparent")};
  color: inherit;

  font-family: inherit;
  text-align: left;

  cursor: pointer;

  transition:
    background 0.15s ease,
    border-color 0.15s ease;

  &:last-child {
    border-bottom: 0;
  }

  &:hover:not(:disabled) {
    background: ${({ theme, $isSelected }) =>
      $isSelected ? theme.colors.accent.muted : theme.colors.background.surface};
  }

  &:disabled {
    opacity: 0.45;

    cursor: not-allowed;
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth.default} dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: calc(-1 * ${({ theme }) => theme.borderWidth.default});
  }
`;

export const Avatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: ${({ theme }) => theme.sizing["9x"]};
  height: ${({ theme }) => theme.sizing["9x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.accent.hover};
`;

export const ItemMain = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["1x"]};

  min-width: 0;
`;

export const PublicKey = styled.span`
  overflow: hidden;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ItemMeta = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
  text-transform: uppercase;
`;

interface InterfaceItemChevronProps {
  $isSelected: boolean;
}

export const ItemChevron = styled.span<InterfaceItemChevronProps>`
  display: flex;
  align-items: center;
  flex-shrink: 0;

  color: ${({ theme, $isSelected }) => ($isSelected ? theme.colors.accent.hover : theme.colors.text.muted)};

  transition: color 0.15s ease;
`;
