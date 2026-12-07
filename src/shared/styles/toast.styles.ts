import { createGlobalStyle } from "styled-components";

export const ToastStyles = createGlobalStyle`
  .Toastify__toast-container {
    --toastify-font-family: ${({ theme }) => theme.typography.fontFamily};
    --toastify-toast-width: 360px;
    --toastify-toast-padding: 16px 36px 18px 18px;
    --toastify-toast-min-height: 64px;
    --toastify-toast-offset: 20px;
    --toastify-toast-bd-radius: ${({ theme }) => theme.radii.small};
    --toastify-toast-shadow: none;
    --toastify-z-index: 2000;
    --toastify-color-dark: ${({ theme }) => theme.colors.background.subtle};
    --toastify-color-light: ${({ theme }) => theme.colors.background.subtle};
    --toastify-text-color-dark: ${({ theme }) => theme.colors.text.primary};
    --toastify-text-color-light: ${({ theme }) => theme.colors.text.primary};
    --toastify-icon-color-info: ${({ theme }) => theme.colors.semantic.info};
    --toastify-icon-color-success: ${({ theme }) => theme.colors.semantic.success};
    --toastify-icon-color-warning: ${({ theme }) => theme.colors.semantic.warning};
    --toastify-icon-color-error: ${({ theme }) => theme.colors.semantic.danger};
    --toastify-color-progress-dark: ${({ theme }) => theme.colors.accent.default};
    --toastify-color-progress-light: ${({ theme }) => theme.colors.accent.default};
    --toastify-color-progress-info: ${({ theme }) => theme.colors.semantic.info};
    --toastify-color-progress-success: ${({ theme }) => theme.colors.semantic.success};
    --toastify-color-progress-warning: ${({ theme }) => theme.colors.semantic.warning};
    --toastify-color-progress-error: ${({ theme }) => theme.colors.semantic.danger};
    --toastify-color-progress-bgo: 0.18;
  }

  .Toastify__toast {
    --orbit-toast-accent: ${({ theme }) => theme.colors.accent.default};

    position: relative;
    overflow: hidden;
    background: ${({ theme }) => theme.colors.background.surface};
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: ${({ theme }) => theme.typography.fontFamily};
    font-size: 12px;
    line-height: 1.55;
    letter-spacing: 0.03em;

    &:focus-visible {
      outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
      outline-offset: 2px;
    }
  }

  .Toastify__toast--info {
    --orbit-toast-accent: ${({ theme }) => theme.colors.semantic.info};
  }

  .Toastify__toast--success {
    --orbit-toast-accent: ${({ theme }) => theme.colors.semantic.success};
  }

  .Toastify__toast--warning {
    --orbit-toast-accent: ${({ theme }) => theme.colors.semantic.warning};
  }

  .Toastify__toast--error {
    --orbit-toast-accent: ${({ theme }) => theme.colors.semantic.danger};
  }

  .Toastify__toast-icon {
    width: 20px;
    margin-inline-end: 12px;
    filter: drop-shadow(0 0 6px var(--orbit-toast-accent));
  }

  .Toastify__close-button {
    top: 8px;
    right: 8px;
    padding: 4px;
    border-radius: ${({ theme }) => theme.radii.small};
    color: ${({ theme }) => theme.colors.text.muted};
    opacity: 1;
    transition:
      background 0.15s ease,
      color 0.15s ease;
  }

  .Toastify__close-button > svg {
    width: 10px;
    height: 12px;
  }

  .Toastify__close-button:hover {
    color: ${({ theme }) => theme.colors.accent.hover};
    background: ${({ theme }) => theme.colors.accent.muted};
  }

  .Toastify__close-button:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }

  .Toastify__progress-bar--wrp {
    height: 3px;
  }

  .Toastify__progress-bar {
    opacity: 1;
  }

  @media (max-width: 480px) {
    .Toastify__toast-container {
      --toastify-toast-offset: 12px;
    }
  }
`;
