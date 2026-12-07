import styled from "styled-components";

export const RowAvatar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.accent.hover};
`;

export const DetailTopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 68px;
  flex-shrink: 0;
  padding: 0 24px;
  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};
  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const DetailIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;

export const DetailTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const DetailTitle = styled.h2`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const DetailStatus = styled.span`
  color: ${({ theme }) => theme.colors.accent.default};
  letter-spacing: 0.06em;
  font-size: 11px;
`;
