import type { ThemeModeType } from "@/shared/types/themeMode.type";

const sizing = {
  "1x": "4px",
  "2x": "8px",
  "3x": "12px",
  "4x": "16px",
  "5x": "20px",
  "6x": "24px",
  "7x": "28px",
  "8x": "32px",
  "9x": "36px",
  "10x": "40px",
  "11x": "44px",
  "12x": "48px",
  "13x": "52px",
  "14x": "56px",
  "15x": "60px",
  "16x": "64px",
  "17x": "68px",
  "18x": "72px",
  "19x": "76px",
  "20x": "80px",
  "21x": "84px",
  "22x": "88px",
  "23x": "92px",
  "24x": "96px",
  "30x": "120px",
  "35x": "140px",
  "40x": "160px",
  "55x": "220px",
  "80x": "320px",
  "90x": "360px",
  "105x": "420px",
  "140x": "560px",
} as const;

const borderWidth = {
  hairline: "1px",
  default: "2px",
} as const;

const breakpoints = {
  mobile: "480px",
  compact: "700px",
  tablet: "760px",
  desktop: "1060px",
  wide: "1100px",
} as const;

const typography = {
  fontFamily: "'Departure Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
  fontFamilyMono: "'Departure Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
  fontSize: {
    small: sizing["3x"],
    base: sizing["4x"],
    large: sizing["5x"],
    title: sizing["7x"],
    display: sizing["11x"],
  },
  letterSpacing: {
    "1x": "0.02em",
    "2x": "0.04em",
    "3x": "0.06em",
    "4x": "0.08em",
    "5x": "0.1em",
    "6x": "0.12em",
    "7x": "0.14em",
    "8x": "0.16em",
  },
} as const;

const radii = {
  small: sizing["1x"],
  medium: sizing["2x"],
  large: sizing["3x"],
} as const;

export interface InterfaceAppTheme {
  mode: ThemeModeType;
  colors: {
    background: {
      canvas: string;
      subtle: string;
      surface: string;
      elevated: string;
      inset: string;
      overlay: string;
    };
    text: {
      primary: string;
      secondary: string;
      muted: string;
      disabled: string;
    };
    border: {
      muted: string;
      default: string;
      strong: string;
      focus: string;
    };
    accent: {
      default: string;
      hover: string;
      active: string;
      muted: string;
      emphasis: string;
      glow: string;
      glowSoft: string;
      glowStrong: string;
    };
    primary: {
      default: string;
      hover: string;
      active: string;
      border: string;
      text: string;
    };
    semantic: {
      success: string;
      warning: string;
      danger: string;
      info: string;
      done: string;
    };
  };
  sizing: Record<keyof typeof sizing, string>;
  borderWidth: Record<keyof typeof borderWidth, string>;
  breakpoints: Record<keyof typeof breakpoints, string>;
  typography: {
    fontFamily: string;
    fontFamilyMono: string;
    fontSize: Record<keyof typeof typography.fontSize, string>;
    letterSpacing: Record<keyof typeof typography.letterSpacing, string>;
  };
  radii: {
    small: string;
    medium: string;
    large: string;
  };
  shadows: {
    card: string;
    glow: string;
    glowStrong: string;
  };
}

export const darkTheme: InterfaceAppTheme = {
  mode: "dark",
  colors: {
    background: {
      canvas: "#060504",
      subtle: "#0D0A07",
      surface: "#140F0A",
      elevated: "#0d141e",
      inset: "#040302",
      overlay: "rgba(4, 3, 2, 0.82)",
    },
    text: {
      primary: "#F0F6FC",
      secondary: "#9198A1",
      muted: "#7D8590",
      disabled: "#484F58",
    },
    border: {
      muted: "#21262D",
      default: "#30363D",
      strong: "#484F58",
      focus: "#58A6FF",
    },
    accent: {
      default: "#58A6FF",
      hover: "#79C0FF",
      active: "#388BFD",
      muted: "#121D2F",
      emphasis: "#1F6FEB",
      glow: "rgba(88, 166, 255, 0.25)",
      glowSoft: "rgba(88, 166, 255, 0.12)",
      glowStrong: "rgba(121, 192, 255, 0.38)",
    },
    primary: {
      default: "#1F6FEB",
      hover: "#388BFD",
      active: "#1A5FD1",
      border: "#58A6FF",
      text: "#FFFFFF",
    },
    semantic: {
      success: "#4ADE80",
      warning: "#F2A93B",
      danger: "#F85149",
      info: "#F0A336",
      done: "#D97706",
    },
  },
  sizing,
  borderWidth,
  breakpoints,
  typography,
  radii,
  shadows: {
    card: `0 ${sizing["4x"]} ${sizing["12x"]} rgba(0, 0, 0, 0.88), 0 0 ${sizing["8x"]} rgba(224, 136, 32, 0.2)`,
    glow: `0 0 ${sizing["5x"]} rgba(240, 163, 54, 0.22)`,
    glowStrong: `0 0 ${sizing["6x"]} rgba(242, 169, 59, 0.38)`,
  },
};

export const lightTheme: InterfaceAppTheme = {
  mode: "light",
  colors: {
    background: {
      canvas: "#F6F8FA",
      subtle: "#FFFFFF",
      surface: "#F0F3F6",
      elevated: "#FFFFFF",
      inset: "#EAEFF2",
      overlay: "rgba(15, 23, 42, 0.45)",
    },
    text: {
      primary: "#1F2328",
      secondary: "#59636E",
      muted: "#6E7781",
      disabled: "#8C959F",
    },
    border: {
      muted: "#D8DEE4",
      default: "#D0D7DE",
      strong: "#8C959F",
      focus: "#0969DA",
    },
    accent: {
      default: "#0969DA",
      hover: "#0550AE",
      active: "#0A69DA",
      muted: "#DDF4FF",
      emphasis: "#0969DA",
      glow: "rgba(9, 105, 218, 0.2)",
      glowSoft: "rgba(9, 105, 218, 0.12)",
      glowStrong: "rgba(9, 105, 218, 0.32)",
    },
    primary: {
      default: "#0969DA",
      hover: "#0550AE",
      active: "#033D8B",
      border: "#0969DA",
      text: "#FFFFFF",
    },
    semantic: {
      success: "#1A7F37",
      warning: "#9A6700",
      danger: "#D1242F",
      info: "#0969DA",
      done: "#8250DF",
    },
  },
  sizing,
  borderWidth,
  breakpoints,
  typography,
  radii,
  shadows: {
    card: `0 ${sizing["4x"]} ${sizing["12x"]} rgba(31, 35, 40, 0.12), 0 0 ${borderWidth.hairline} rgba(31, 35, 40, 0.2)`,
    glow: `0 0 ${sizing["5x"]} rgba(9, 105, 218, 0.16)`,
    glowStrong: `0 0 ${sizing["6x"]} rgba(9, 105, 218, 0.24)`,
  },
};
