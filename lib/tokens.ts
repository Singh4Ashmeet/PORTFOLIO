/**
 * Centralized Design Tokens — Phase 1 Visual Identity
 * Dark editorial aesthetic: near-black charcoal, warm white, muted grey, electric cyan.
 */
export const designTokens = {
  colors: {
    background: "#0b0d0e",
    surface: "#121518",
    card: "#161a1e",
    panel: "#101316",
    textPrimary: "#f4f1ea",
    textSecondary: "#9a9ea4",
    textMuted: "#6c727a",
    accent: "#22d3ee",
    border: "rgba(244, 241, 234, 0.1)",
    borderHover: "rgba(34, 211, 238, 0.42)",
  },
  typography: {
    editorial: "var(--font-editorial), Georgia, serif",
    sans: "var(--font-sans), system-ui, -apple-system, sans-serif",
    mono: "var(--font-jetbrains), ui-monospace, SFMono-Regular, monospace",
    sizes: {
      display: "clamp(2.75rem, 5.5vw, 5.25rem)",
      h1: "clamp(2.25rem, 4vw, 3.75rem)",
      h2: "clamp(1.75rem, 3vw, 2.75rem)",
      label: "11px",
    },
  },
  layout: {
    containerMaxWidth: "1320px",
    sectionSpacingY: "5rem",
    radii: {
      button: "9999px",
      card: "12px",
      panel: "8px",
    },
  },
  motion: {
    ease: [0.22, 1, 0.36, 1] as const,
    durationFast: 0.3,
    durationBase: 0.55,
    durationSlow: 0.75,
  },
} as const;
