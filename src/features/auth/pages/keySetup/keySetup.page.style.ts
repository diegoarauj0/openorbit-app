import { styled } from "styled-components";

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  min-height: 100vh;
  padding: ${({ theme }) => theme.sizing["6x"]};

  background: ${({ theme }) => theme.colors.background.canvas};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
`;

export const Logo = styled.img`
  width: ${({ theme }) => theme.sizing["24x"]};
  height: ${({ theme }) => theme.sizing["24x"]};
  margin-bottom: ${({ theme }) => theme.sizing["5x"]};

  object-fit: contain;
  image-rendering: pixelated;

  filter: ${({ theme }) =>
    theme.mode === "dark"
      ? `invert(1) drop-shadow(0 0 ${theme.sizing["4x"]} ${theme.colors.accent.glow})`
      : `drop-shadow(0 0 ${theme.sizing["4x"]} ${theme.colors.accent.glow})`};
`;

export const Title = styled.h1`
  margin-bottom: ${({ theme }) => theme.sizing["10x"]};

  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.text.primary} 0%,
    ${({ theme }) => theme.colors.text.primary} 43%,
    ${({ theme }) => theme.colors.accent.default} 45%,
    ${({ theme }) => theme.colors.accent.emphasis} 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;

  font-size: ${({ theme }) => theme.typography.fontSize.title};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["8x"]};
  text-transform: uppercase;

  filter: drop-shadow(0 0 ${({ theme }) => theme.sizing["5x"]} ${({ theme }) => theme.colors.accent.glow});
`;

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["4x"]};

  width: 100%;
  max-width: ${({ theme }) => theme.sizing["80x"]};
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.sizing["4x"]};
`;

export const FormTitle = styled.h2`
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: ${({ theme }) => theme.typography.fontSize.base};
  font-weight: 400;
  letter-spacing: ${({ theme }) => theme.typography.letterSpacing["6x"]};
  text-transform: uppercase;
  text-shadow: 0 0 ${({ theme }) => theme.sizing["3x"]} ${({ theme }) => theme.colors.accent.glowSoft};
`;
