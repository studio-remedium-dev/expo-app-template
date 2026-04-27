// Shared types — extend as needed for your app domain

export type AppEnv = "development" | "preview" | "production";

export type Setting = {
  key: string;
  value: string;
  updated_at: string;
};
