import { styled } from "styled-components";

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  min-height: 60px;
  padding: 0 24px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  min-width: 0;
`;

export const BackButton = styled.button`
  display: none;

  padding: 6px 8px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: transparent;
  color: ${({ theme }) => theme.colors.text.secondary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: 16px;
  line-height: 1;

  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.focus};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  @media screen and (max-width: 1060px) {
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

  width: 40px;
  height: 40px;

  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: 0;

  background: ${({ theme }) => theme.colors.background.elevated};
`;

export const AvatarText = styled.span`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.06em;
`;

export const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  min-width: 0;
`;

export const HeaderName = styled.h2`
  margin: 0;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: ${({ theme }) => theme.colors.text.primary};

  font-size: 15px;
  font-weight: 400;
  letter-spacing: 0.03em;
`;

export const HeaderStatus = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 11px;
  letter-spacing: 0.03em;

  &::before {
    width: 6px;
    height: 6px;

    border-radius: 0;

    background: ${({ theme }) => theme.colors.semantic.success};
    content: "";
  }
`;
