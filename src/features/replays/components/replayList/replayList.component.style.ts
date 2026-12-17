import { styled } from "styled-components";

export const List = styled.div`
  display: flex;
  flex-direction: column;
`;

export const EmptyState = styled.p`
  padding: ${({ theme }) => theme.sizing["8x"]} ${({ theme }) => theme.sizing["5x"]};

  color: ${({ theme }) => theme.colors.text.muted};

  font-size: ${({ theme }) => theme.typography.fontSize.small};
  line-height: 1.6;
  text-align: center;
`;
