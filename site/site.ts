import type { SiteMeta, Theme } from "@/lib/site";

// Nova X: a Swiss launch poster on cool paper, one ultraviolet accent (site/DESIGN.md).
export const meta: SiteMeta = {
  name: "Nova X",
  title: "Nova X · Launch-day energy for a console that doesn't exist",
  description: "Nova X is a fictional next-gen console: 8K at 120 fps, a seam of light, launch 11·11·26. Concept website by Triozen Tech.",
  loaderText: "NOVA X",
  loader: false, // the site's own I6 pixel loader (site/components/LaunchLoader.tsx)
  cursor: true,
  record: { duration: 36 },
};

export const theme: Theme = {
  bg: "#F0EFF4",
  surface: "#FFFFFF",
  text: "#15121D",
  muted: "#5E5A69",
  accent: "#6A2BF2",
  accentText: "#FFFFFF",
  line: "rgba(21, 18, 29, 0.14)",
  fontDisplay: "'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif",
  fontBody: "'Hanken Grotesk Variable', 'Helvetica Neue', Arial, sans-serif",
  radius: 0,
  heroText: "#15121D",
};
