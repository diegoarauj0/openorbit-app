import type { ThemeModeType } from "@/shared/types/themeMode.type";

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
  typography: {
    fontFamily: string;
    fontFamilyMono: string;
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

const typography = {
  fontFamily: "'Departure Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
  fontFamilyMono: "'Departure Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
};

const radii = {
  small: "2px",
  medium: "6px",
  large: "12px",
};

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
  typography,
  radii,
  shadows: {
    card: "0 16px 48px rgba(0, 0, 0, 0.88), 0 0 30px rgba(224, 136, 32, 0.2)",
    glow: "0 0 18px rgba(240, 163, 54, 0.22)",
    glowStrong: "0 0 24px rgba(242, 169, 59, 0.38)",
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
  typography,
  radii,
  shadows: {
    card: "0 16px 48px rgba(31, 35, 40, 0.12), 0 0 1px rgba(31, 35, 40, 0.2)",
    glow: "0 0 18px rgba(9, 105, 218, 0.16)",
    glowStrong: "0 0 24px rgba(9, 105, 218, 0.24)",
  },
};
