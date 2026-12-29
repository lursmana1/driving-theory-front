"use client";

import { useMemo } from "react";
import { ConfigProvider, theme as antdThemes } from "antd";
import type { ConfigProviderProps, ThemeConfig } from "antd";
import { color, darkColor, fontFamily, radius } from "@/styles/tokens";
import { APP_QUERY } from "@/utills/helpers/appMode";
import { useMediaQuery } from "@/utills/helpers/hooks/useMediaQuery";
import { useTheme } from "@/utills/helpers/hooks/useTheme";

/** The colours antd needs; both palettes have them. */
type Palette = Record<keyof typeof darkColor, string>;

/** Ant Design reads the same design tokens as Tailwind (see src/styles/tokens.ts). */
function antdTheme(dark: boolean, isApp: boolean): ThemeConfig {
  const c: Palette = dark ? darkColor : color;
  return {
    algorithm: dark ? antdThemes.darkAlgorithm : antdThemes.defaultAlgorithm,
    token: {
      colorPrimary: c.accent,
      colorLink: c.accent,
      colorLinkHover: c.accentStrong,
      colorInfo: c.accent,
      colorSuccess: c.success,
      colorError: c.danger,
      colorWarning: c.warning,
      colorText: c.fg,
      colorTextSecondary: c.fgMuted,
      colorTextTertiary: c.fgSubtle,
      colorTextQuaternary: c.fgFaint,
      colorBorder: c.line,
      colorBorderSecondary: c.lineSubtle,
      colorBgContainer: c.surface,
      colorBgElevated: c.surface,
      colorBgLayout: c.canvas,
      colorFillAlter: c.surfaceMuted,
      colorFillSecondary: c.surfaceSunken,
      fontFamily,
      // Default-size controls are 32 px: the small corner, as on our own short buttons.
      borderRadius: radius.controlSm,
      borderRadiusLG: radius.card,
      borderRadiusSM: radius.xs,
      // "large" inputs and buttons (auth forms) at 48 px: a comfortable thumb target (antd default 40).
      controlHeightLG: 48,
    },
    components: {
      // Text on primary buttons: white on light, dark on the light night
      // accent (white on it fails contrast), as `text-on-accent` does.
      // "large" buttons and inputs are 48 px, so they get the full control corner.
      Button: {
        primaryColor: c.onAccent,
        borderRadiusLG: radius.control,
        // In the app they look like the buttons of its other screens.
        ...(isApp && { fontWeight: 700, primaryShadow: "none" }),
      },
      Input: { borderRadiusLG: radius.control },
    },
  };
}

/** The app's forms: filled fields without a frame, no red stars (every field is needed). */
const APP_FORMS = {
  variant: "filled",
  form: { requiredMark: false },
} satisfies ConfigProviderProps;

/** Loaded lazily by `AppShell`, so pages without antd (the landing page) skip antd's runtime. */
export default function AntdTheme({ children }: { children: React.ReactNode }) {
  const dark = useTheme() === "dark";
  const isApp = useMediaQuery(APP_QUERY);
  const config = useMemo(() => antdTheme(dark, isApp), [dark, isApp]);
  return (
    <ConfigProvider theme={config} {...(isApp && APP_FORMS)}>
      {children}
    </ConfigProvider>
  );
}
