export type ThemeName = "global" | "beach" | "forest" | "temple";

export interface ThemeColors {
  gradientStart: string;
  gradientEnd: string;
  accent: string;
  accentLight: string;
  textOnGradient: string;
}

export const themes: Record<ThemeName, ThemeColors> = {
  global: {
    gradientStart: "#0A3D62",
    gradientEnd: "#1D9E75",
    accent: "#1D9E75",
    accentLight: "#D1F2E5",
    textOnGradient: "#FFFFFF",
  },
  beach: {
    gradientStart: "#0077B6",
    gradientEnd: "#90E0EF",
    accent: "#0077B6",
    accentLight: "#CAF0F8",
    textOnGradient: "#FFFFFF",
  },
  forest: {
    gradientStart: "#2D6A4F",
    gradientEnd: "#95D5B2",
    accent: "#2D6A4F",
    accentLight: "#D8F3DC",
    textOnGradient: "#FFFFFF",
  },
  temple: {
    gradientStart: "#E07A1A",
    gradientEnd: "#C44536",
    accent: "#E07A1A",
    accentLight: "#FDDCB5",
    textOnGradient: "#FFFFFF",
  },
};

export function getThemeCSSVars(theme: ThemeName): Record<string, string> {
  const t = themes[theme];
  return {
    "--gradient-start": t.gradientStart,
    "--gradient-end": t.gradientEnd,
    "--accent": t.accent,
    "--accent-light": t.accentLight,
    "--text-on-gradient": t.textOnGradient,
  };
}
