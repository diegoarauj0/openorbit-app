import { styled } from "styled-components";

export const List = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;

  min-height: 0;

  overflow-y: auto;
`;

export const PeerList = styled.section`
  display: flex;
  flex: 1;
  flex-direction: column;

  min-width: 0;
  min-height: 0;
  overflow: hidden;

  border: 2px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.subtle};
`;

export const PeerListHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  gap: 12px;

  padding: 14px 18px;

  border-bottom: 2px solid ${({ theme }) => theme.colors.border.muted};
`;

export const Title = styled.h2`
  color: ${({ theme }) => theme.colors.accent.hover};

  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const Badge = styled.span`
  padding: 3px 8px;

  border: 2px solid ${({ theme }) => theme.colors.border.muted};
  border-radius: ${({ theme }) => theme.radii.small};

  background: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

export const EmptyList = styled.p`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;

  margin: 0;
  padding: 32px 18px;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 12px;
  line-height: 1.6;
  text-align: center;
`;
