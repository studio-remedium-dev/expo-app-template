export const colors = {
  primary: "#3b82f6",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  muted: "#6b7280",
  background: "#f8fafc",
  surface: "#ffffff",
  text: {
    primary: "#111827",
    secondary: "#6b7280",
    inverse: "#ffffff",
  },
} as const;

// Tint a hex color with opacity (e.g. tint(colors.primary, 0.1) → semi-transparent blue bg)
export function tint(hex: string, opacity: number): string {
  const alpha = Math.round(opacity * 255).toString(16).padStart(2, "0");
  return `${hex}${alpha}`;
}
