import { styled } from "styled-components";

interface InterfaceItemButtonProps {
  $isSelected: boolean;
}

export const ItemButton = styled.button<InterfaceItemButtonProps>`
  display: flex;
  align-items: center;
  gap: 12px;

  width: 100%;
  padding: 14px 18px;

  border: 0;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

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
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: -2px;
  }
`;

export const Avatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 36px;
  height: 36px;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.accent.hover};
`;

export const ItemMain = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
`;

export const PublicKey = styled.span`
  overflow: hidden;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 12px;
  letter-spacing: 0.04em;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ItemMeta = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.06em;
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
