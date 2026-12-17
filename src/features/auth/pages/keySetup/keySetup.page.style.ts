import { styled } from "styled-components";

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  min-height: 100vh;
  padding: 24px;

  background: ${({ theme }) => theme.colors.background.canvas};
  color: ${({ theme }) => theme.colors.text.primary};

  font-family: ${({ theme }) => theme.typography.fontFamily};
`;

export const Logo = styled.img`
  width: 96px;
  height: 96px;
  margin-bottom: 20px;

  object-fit: contain;
  image-rendering: pixelated;

  filter: ${({ theme }) =>
    theme.mode === "dark"
      ? `invert(1) drop-shadow(0 0 16px ${theme.colors.accent.glow})`
      : `drop-shadow(0 0 16px ${theme.colors.accent.glow})`};
`;

export const Title = styled.h1`
  margin-bottom: 40px;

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

  font-size: 28px;
  font-weight: 400;
  letter-spacing: 0.16em;
  text-transform: uppercase;

  filter: drop-shadow(0 0 18px ${({ theme }) => theme.colors.accent.glow});
`;

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 100%;
  max-width: 320px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const FormTitle = styled.h2`
  color: ${({ theme }) => theme.colors.text.secondary};

  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-shadow: 0 0 12px ${({ theme }) => theme.colors.accent.glowSoft};
`;
