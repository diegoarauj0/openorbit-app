import { styled } from "styled-components";

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.sizing["4x"]};

  min-height: ${({ theme }) => theme.sizing["15x"]};
  padding: 0 ${({ theme }) => theme.sizing["6x"]};

  border-bottom: ${({ theme }) => theme.borderWidth.default} solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["4x"]};

  min-width: 0;
`;

export const BackButton = styled.button`
  display: none;

  padding: ${({ theme }) => theme.sizing["2x"]} ${({ theme }) => theme.sizing["2x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: transparent;
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  line-height: 1;

  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.focus};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

export const Avatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: ${({ theme }) => theme.sizing["10x"]};
  height: ${({ theme }) => theme.sizing["10x"]};

  border: ${({ theme }) => theme.borderWidth.hairline} solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.elevated};
`;

export const AvatarText = styled.span`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["3x"]};
`;

export const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["1x"]};

  min-width: 0;
`;

export const HeaderName = styled.h2`
  margin: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: ${({ theme }) => theme.typography.fontSize.base};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};
`;

export const HeaderStatus = styled.span`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.sizing["2x"]};

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["2x"]};

  &::before {
    width: ${({ theme }) => theme.sizing["2x"]};
    height: ${({ theme }) => theme.sizing["2x"]};

    border-radius: 0;

    background: ${({ theme }) => theme.colors.semantic.success};
    content: "";
  }
`;
