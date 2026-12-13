import { createGlobalStyle } from "styled-components";

export const NotificationStyles = createGlobalStyle`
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

    position: fixed;
    z-index: var(--toastify-z-index);

    display: flex;
    flex-direction: column;

    width: var(--toastify-toast-width);
    padding: 4px;
    box-sizing: border-box;

    color: ${({ theme }) => theme.colors.text.primary};
  }

  .Toastify__toast-container--top-left {
    top: var(--toastify-toast-offset);
    left: var(--toastify-toast-offset);
  }

  .Toastify__toast-container--top-center {
    top: var(--toastify-toast-offset);
    left: 50%;
    transform: translateX(-50%);
    align-items: center;
  }

  .Toastify__toast-container--top-right {
    top: var(--toastify-toast-offset);
    right: var(--toastify-toast-offset);
    align-items: end;
  }

  .Toastify__toast-container--bottom-left {
    bottom: var(--toastify-toast-offset);
    left: var(--toastify-toast-offset);
  }

  .Toastify__toast-container--bottom-center {
    bottom: var(--toastify-toast-offset);
    left: 50%;
    transform: translateX(-50%);
    align-items: center;
  }

  .Toastify__toast-container--bottom-right {
    right: var(--toastify-toast-offset);
    bottom: var(--toastify-toast-offset);
    align-items: end;
  }

  .Toastify__toast {
    --orbit-toast-accent: ${({ theme }) => theme.colors.accent.default};

    position: relative;

    display: flex;
    align-items: center;
    flex: 1 auto;

    width: 100%;
    min-height: var(--toastify-toast-min-height);
    margin-bottom: 10px;
    padding: var(--toastify-toast-padding);
    box-sizing: border-box;

    overflow: hidden;

    border-radius: var(--toastify-toast-bd-radius);

    background: ${({ theme }) => theme.colors.background.surface};
    box-shadow: var(--toastify-toast-shadow);
    color: ${({ theme }) => theme.colors.text.primary};

    font-family: ${({ theme }) => theme.typography.fontFamily};
    font-size: 12px;
    line-height: 1.55;
    letter-spacing: 0.03em;
    word-break: break-word;

    cursor: default;
    touch-action: none;

    &:focus-visible {
      outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
      outline-offset: 2px;
    }
  }

  .Toastify__toast.orbit-toast-confirmation {
    padding: 16px 18px 18px;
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
    position: absolute;
    top: 8px;
    right: 8px;

    padding: 4px;

    border: 0;
    border-radius: ${({ theme }) => theme.radii.small};

    background: transparent;
    color: ${({ theme }) => theme.colors.text.muted};
    opacity: 1;

    cursor: pointer;

    transition:
      background 0.15s ease,
      color 0.15s ease;
  }

  .Toastify__close-button > svg {
    width: 10px;
    height: 12px;
  }

  .Toastify__close-button:hover {
    background: ${({ theme }) => theme.colors.accent.muted};
    color: ${({ theme }) => theme.colors.accent.hover};
  }

  .Toastify__close-button:focus-visible {
    outline: 2px dashed ${({ theme }) => theme.colors.border.focus};
    outline-offset: 2px;
  }

  .Toastify__progress-bar--wrp {
    position: absolute;
    bottom: 0;
    left: 0;

    width: 100%;
    height: 3px;
  }

  .Toastify__progress-bar {
    height: 100%;

    opacity: 1;
  }

  @media (max-width: 480px) {
    .Toastify__toast-container {
      --toastify-toast-offset: 12px;

      width: 100vw;
      padding: 0;
    }

    .Toastify__toast-container--top-left,
    .Toastify__toast-container--top-center,
    .Toastify__toast-container--top-right {
      top: env(safe-area-inset-top);
      left: env(safe-area-inset-left);
      transform: translateX(0);
    }

    .Toastify__toast-container--bottom-left,
    .Toastify__toast-container--bottom-center,
    .Toastify__toast-container--bottom-right {
      bottom: env(safe-area-inset-bottom);
      left: env(safe-area-inset-left);
      transform: translateX(0);
    }

    .Toastify__toast {
      margin-bottom: 0;

      border-radius: 0;
    }
  }
`;
