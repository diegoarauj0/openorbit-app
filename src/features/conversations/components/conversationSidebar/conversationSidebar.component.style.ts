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

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: ${({ $isHiddenOnMobile }) => ($isHiddenOnMobile ? "none" : "flex")};
  }
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  flex-shrink: 0;

  height: ${({ theme }) => theme.sizing["15x"]};
  padding: 0 ${({ theme }) => theme.sizing["5x"]};

  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const Title = styled.h1`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.large};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["6x"]};
  text-transform: uppercase;
`;

export const SearchArea = styled.div`
  margin-top: ${({ theme }) => theme.sizing["6x"]};
  padding: 0 ${({ theme }) => theme.sizing["5x"]} ${({ theme }) => theme.sizing["4x"]};
`;

export const SearchBox = styled.label`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["2x"]};

  padding: 0 ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.inset};

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.border.focus};
    box-shadow: 0 0 0 ${({ theme }) => theme.sizing["1x"]} ${({ theme }) => theme.colors.accent.glowSoft};
  }
`;

export const SearchIcon = styled.span`
  color: ${({ theme }) => theme.colors.text.muted};

  font-family: sans-serif;
  font-size: ${({ theme }) => theme.typography.fontSize.large};
  line-height: 1;
`;

export const SearchShortcut = styled.span`
  color: ${({ theme }) => theme.colors.text.disabled};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const SearchInput = styled.input`
  flex: 1;
  width: 100%;
  padding: ${({ theme }) => theme.sizing["3x"]} 0;

  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["1x"]};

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

  padding: ${({ theme }) => theme.sizing["1x"]} ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["4x"]};
`;

export const SectionLabel = styled.span`
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["2x"]};

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["5x"]};
  text-transform: uppercase;
`;

interface InterfaceContactButtonProps {
  $isSelected: boolean;
}

export const ContactButton = styled.button<InterfaceContactButtonProps>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["3x"]};

  width: 100%;
  padding: ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.sizing["3x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ $isSelected, theme }) => ($isSelected ? theme.colors.border.focus : "transparent")};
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
    outline: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.focus};
    outline-offset: calc(-1 * ${({ theme }) => theme.borderWidth.hairline});
  }
`;

export const Avatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: ${({ theme }) => theme.sizing["11x"]};
  height: ${({ theme }) => theme.sizing["11x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.elevated};

  position: relative;
`;

export const AvatarStatus = styled.span`
  position: absolute;
  right: calc(-1 * ${({ theme }) => theme.borderWidth.hairline});
  bottom: ${({ theme }) => theme.borderWidth.hairline};

  width: ${({ theme }) => theme.sizing["2x"]};
  height: ${({ theme }) => theme.sizing["2x"]};

  border: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.background.surface};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.semantic.success};
`;

export const AvatarText = styled.span`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["1x"]};

  min-width: 0;
  flex: 1;
`;

export const ContactTopRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.sizing["3x"]};

  min-width: 0;
`;

export const ContactName = styled.span`
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const ContactMeta = styled.span`
  flex-shrink: 0;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const ContactPreview = styled.span`
  min-width: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.4;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.sizing["2x"]};

  padding: ${({ theme }) => theme.sizing["7x"]} ${({ theme }) => theme.sizing["5x"]};
`;

export const EmptyTitle = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const EmptyDescription = styled.p`
  margin: 0;

  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.6;
`;
