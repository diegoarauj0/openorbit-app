import { styled } from "styled-components";

interface InterfaceSidebarProps {
  $isHiddenOnMobile: boolean;
}

export const Sidebar = styled.aside<InterfaceSidebarProps>`
  display: flex;
  flex-direction: column;

  min-width: 0;
  min-height: 0;

  padding-right: 0;

  background: ${({ theme }) => theme.colors.background.canvas};

  @media screen and (max-width: 1060px) {
    display: ${({ $isHiddenOnMobile }) => ($isHiddenOnMobile ? "none" : "flex")};
  }
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  flex-shrink: 0;

  height: 60px;
  padding: 0 20px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const Title = styled.h1`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 20px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const SearchArea = styled.div`
  margin-top: 24px;
  padding: 0 20px 14px;
`;

export const SearchBox = styled.label`
  display: flex;
  align-items: center;
  gap: 9px;

  padding: 0 11px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.inset};

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.border.focus};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.accent.glowSoft};
  }
`;

export const SearchIcon = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-family: sans-serif;
  font-size: 21px;
  line-height: 1;
`;

export const SearchShortcut = styled.span`
  color: ${({ theme }) => theme.colors.text.disabled};

  font-size: 10px;
  letter-spacing: 0.04em;
`;

export const SearchInput = styled.input`
  flex: 1;
  width: 100%;
  padding: 11px 0;

  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 12px;
  letter-spacing: 0.02em;

  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.muted};
  }
`;

export const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;

  min-height: 0;
  overflow-y: auto;

  padding: 4px 10px 16px;
`;

export const SectionLabel = styled.span`
  padding: 12px 8px 8px;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

interface InterfaceContactButtonProps {
  $isSelected: boolean;
}

export const ContactButton = styled.button<InterfaceContactButtonProps>`
  display: flex;
  align-items: center;
  gap: 12px;

  width: 100%;
  padding: 12px 10px;

  border: 1px solid ${({ $isSelected, theme }) => ($isSelected ? theme.colors.border.focus : "transparent")};
  border-radius: 0;

  background: ${({ $isSelected, theme }) =>
    $isSelected ? `linear-gradient(100deg, ${theme.colors.accent.muted}, rgba(18, 29, 47, 0.42))` : "transparent"};
  color: inherit;

  font-family: ${({ theme }) => theme.typography.fontFamily};
  text-align: left;

  cursor: pointer;

  &:hover {
    background: ${({ $isSelected, theme }) =>
      $isSelected ? theme.colors.accent.muted : theme.colors.background.surface};
  }

  &:focus-visible {
    outline: 1px solid ${({ theme }) => theme.colors.border.focus};
    outline-offset: -1px;
  }
`;

export const Avatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 44px;
  height: 44px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.elevated};

  position: relative;
`;

export const AvatarStatus = styled.span`
  position: absolute;
  right: -1px;
  bottom: 1px;

  width: 8px;
  height: 8px;

  border: 2px solid ${({ theme }) => theme.colors.background.surface};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.semantic.success};
`;

export const AvatarText = styled.span`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.06em;
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  min-width: 0;
  flex: 1;
`;

export const ContactTopRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;

  min-width: 0;
`;

export const ContactName = styled.span`
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 13px;
  letter-spacing: 0.03em;
`;

export const ContactMeta = styled.span`
  flex-shrink: 0;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 10px;
  letter-spacing: 0.03em;
`;

export const ContactPreview = styled.span`
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 11px;
  line-height: 1.4;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;

  padding: 28px 20px;
`;

export const EmptyTitle = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 13px;
  letter-spacing: 0.04em;
`;

export const EmptyDescription = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 11px;
  line-height: 1.6;
`;
