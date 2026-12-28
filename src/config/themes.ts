import type { BrandColors } from "@/types";

/**
 * Colour themes. Each one sets the six brand tokens; every component reads only
 * those tokens, so a theme re-colours the whole site, including the SVG artwork.
 *
 *  ink       dark surfaces, and text on light surfaces
 *  midnight  raised dark surfaces
 *  champagne accent: buttons, rules, artwork, focus rings (ink text sits on it)
 *  ivory     main light surface
 *  stone     secondary light surface
 *  slate     secondary text on light surfaces (keep 4.5:1 on ivory)
 */
export const themes = {
  navy: {
    label: "Lutyens navy",
    description: "Deep navy with champagne gold. Classic and institutional.",
    colors: { ink: "#101D32", midnight: "#172C46", champagne: "#C6A66B", ivory: "#F8F7F3", stone: "#E7E2D6", slate: "#56657A" },
  },
  royalPink: {
    label: "Royal blue and baby pink",
    description: "Royal blue with soft baby pink. Elegant and approachable.",
    colors: { ink: "#14214D", midnight: "#1E2F66", champagne: "#F4B6C8", ivory: "#FBF7F8", stone: "#F1E4E8", slate: "#5A5F78" },
  },
  navySky: {
    label: "Navy and sky blue",
    description: "Navy with sky blue. Trustworthy, fresh and clear.",
    colors: { ink: "#0F2340", midnight: "#17335A", champagne: "#7CC4EE", ivory: "#F6F9FC", stone: "#E2ECF4", slate: "#4F6178" },
  },
  forest: {
    label: "Forest and light green",
    description: "Deep green with light green. Growth, calm, wealth.",
    colors: { ink: "#0F2A1E", midnight: "#173D2C", champagne: "#A8D8A0", ivory: "#F6F9F4", stone: "#E3ECDF", slate: "#4E6156" },
  },
  purplePink: {
    label: "Purple and baby pink",
    description: "Purple with baby pink. Premium, warm and modern.",
    colors: { ink: "#2A1840", midnight: "#3B2358", champagne: "#F2B8CF", ivory: "#FAF7FB", stone: "#EDE4F0", slate: "#625872" },
  },
  violetBlue: {
    label: "Violet and light blue",
    description: "Violet with light blue. Creative and calm.",
    colors: { ink: "#241C4F", midnight: "#33296B", champagne: "#A9C9F5", ivory: "#F7F7FC", stone: "#E6E5F3", slate: "#5A5A7A" },
  },
  plumMagenta: {
    label: "Plum and magenta",
    description: "Plum with magenta. Bold and memorable.",
    colors: { ink: "#2E0E28", midnight: "#40143A", champagne: "#EC74B0", ivory: "#FCF6F9", stone: "#F3E3EB", slate: "#6B5463" },
  },
  blueGreen: {
    label: "Blue and light green",
    description: "Blue with light green. Fintech feel, positive.",
    colors: { ink: "#10264A", midnight: "#183766", champagne: "#7FD1A8", ivory: "#F5F9F8", stone: "#E1EDEA", slate: "#4D6070" },
  },
  skyLight: {
    label: "Sky blue and light blue",
    description: "Blues throughout. Airy and friendly.",
    colors: { ink: "#12304D", midnight: "#1B4468", champagne: "#9FD3F2", ivory: "#F4F9FD", stone: "#E0EEF8", slate: "#4B6378" },
  },
  greenMagenta: {
    label: "Green and magenta",
    description: "Deep green with magenta. Striking and youthful.",
    colors: { ink: "#0E2B22", midnight: "#133B2F", champagne: "#EF86BE", ivory: "#F7F8F5", stone: "#E6EBE3", slate: "#4F5F57" },
  },
  violetGreen: {
    label: "Violet and light green",
    description: "Violet with light green. Fresh and lively.",
    colors: { ink: "#22184A", midnight: "#30245F", champagne: "#B5E3A8", ivory: "#F7F7FB", stone: "#E7E6F1", slate: "#5A5878" },
  },
} satisfies Record<string, { label: string; description: string; colors: BrandColors }>;

export type ThemeName = keyof typeof themes;
export const themeNames = Object.keys(themes) as ThemeName[];
export const THEME_STORAGE_KEY = "site-theme";
