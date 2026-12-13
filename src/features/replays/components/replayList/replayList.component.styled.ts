import { styled } from "styled-components";

export const List = styled.div`
  display: flex;
  flex-direction: column;
`;

export const EmptyState = styled.p`
  padding: 32px 18px;

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: 12px;
  line-height: 1.6;
  text-align: center;
`;
