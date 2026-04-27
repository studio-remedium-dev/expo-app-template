import type { ExpoConfig } from "expo/config";

// APP_ENV controls which environment is active.
// Set in your .env or pass when building:
//   APP_ENV=production ./scripts/release.sh
const ENV = (process.env.APP_ENV ?? "development") as
  | "development"
  | "preview"
  | "production";

const IS_PROD = ENV === "production";
const IS_PREVIEW = ENV === "preview";

// ─── Change these for each new app ───────────────────────────────────────────
const APP_NAME = "AppName";
const BUNDLE_ID = "com.yourcompany.appname";
const SLUG = "app-name";
const EAS_PROJECT_ID = "FILL_IN_AFTER_eas_init";
// ─────────────────────────────────────────────────────────────────────────────

const suffix = IS_PROD ? "" : IS_PREVIEW ? ".preview" : ".dev";

const config: ExpoConfig = {
  name: IS_PROD ? APP_NAME : `${APP_NAME} (${IS_PREVIEW ? "Preview" : "Dev"})`,
  slug: SLUG,
  version: "1.0.0",
  orientation: "portrait",
  scheme: SLUG,
  userInterfaceStyle: "automatic",
  newArchEnabled: true,

  icon: "./assets/icon.png",
  splash: {
    image: "./assets/splash-icon.png",
    resizeMode: "contain",
    backgroundColor: "#ffffff",
  },

  ios: {
    supportsTablet: false,
    bundleIdentifier: `${BUNDLE_ID}${suffix}`,
    infoPlist: {
      NSFaceIDUsageDescription: `${APP_NAME} uses Face ID to protect your data.`,
    },
  },

  android: {
    package: `${BUNDLE_ID.replace(/-/g, "_")}${suffix.replace(/\./g, "_")}`,
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#ffffff",
    },
  },

  web: {
    favicon: "./assets/favicon.png",
  },

  plugins: [
    "expo-router",
    "expo-sqlite",
    "expo-secure-store",
    "expo-local-authentication",
    [
      "expo-notifications",
      {
        icon: "./assets/notification-icon.png",
        color: "#3b82f6",
      },
    ],
  ],

  experiments: { typedRoutes: true },

  extra: {
    appEnv: ENV,
    eas: { projectId: EAS_PROJECT_ID },
  },
};

export default config;
