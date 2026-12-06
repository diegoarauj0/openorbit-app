export const theme = {
  colors: {
    background: {
      canvas: '#060504',
      subtle: '#0D0A07',
      surface: '#140F0A',
      elevated: '#1E160D',
      inset: '#040302',
      overlay: 'rgba(4, 3, 2, 0.82)',
    },
    text: {
      primary: '#F0F6FC',
      secondary: '#9198A1',
      muted: '#7D8590',
      disabled: '#484F58',
    },
    border: {
      muted: '#21262D',
      default: '#30363D',
      strong: '#484F58',
      focus: '#58A6FF',
    },
    accent: {
      default: '#58A6FF',
      hover: '#79C0FF',
      active: '#388BFD',
      muted: '#121D2F',
      emphasis: '#1F6FEB',
      glow: 'rgba(88, 166, 255, 0.25)',
      glowSoft: 'rgba(88, 166, 255, 0.12)',
      glowStrong: 'rgba(121, 192, 255, 0.38)',
    },
    primary: {
      default: '#1F6FEB',
      hover: '#388BFD',
      active: '#1A5FD1',
      border: '#58A6FF',
      text: '#FFFFFF',
    },
    semantic: {
      success: '#4ADE80',
      warning: '#F2A93B',
      danger: '#F85149',
      info: '#F0A336',
      done: '#D97706',
    },
  },
  typography: {
    fontFamily: "'Departure Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
    fontFamilyMono: "'Departure Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
  },
  radii: {
    small: '2px',
    medium: '6px',
    large: '12px',
  },
  shadows: {
    card: '0 16px 48px rgba(0, 0, 0, 0.88), 0 0 30px rgba(224, 136, 32, 0.2)',
    glow: '0 0 18px rgba(240, 163, 54, 0.22)',
    glowStrong: '0 0 24px rgba(242, 169, 59, 0.38)',
  },
} as const;

import 'styled-components';

type ThemeType = typeof theme;

declare module 'styled-components' {
  export interface DefaultTheme extends ThemeType {}
}
