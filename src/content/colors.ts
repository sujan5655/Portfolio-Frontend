import type { ProjectTheme } from "./types";

/**
 * Named colour themes taken from nature (Nepal's hills, lakes and soil).
 * Used for skills, project cards, timeline, filters and page links.
 *   accent = main colour, soft = pale tint, from/to = gentle two-tone,
 *   ink = darker shade for text and buttons (keeps contrast high).
 */
export const colorThemes = {
  pine: { accent: "#2E5E4E", soft: "#E1EBE4", from: "#3A6E5C", to: "#2E5E4E", ink: "#234A3D" },
  lake: { accent: "#3D6F8E", soft: "#E0EAF0", from: "#4A7C9A", to: "#3D6F8E", ink: "#2E5670" },
  ochre: { accent: "#B07A2A", soft: "#F3E9D5", from: "#BE8A3C", to: "#A87326", ink: "#7E5519" },
  clay: { accent: "#A14F3D", soft: "#F2E3DD", from: "#AE5F4C", to: "#9A4937", ink: "#803B2C" },
  heather: { accent: "#6B5A7B", soft: "#ECE7EF", from: "#786789", to: "#655474", ink: "#524460" },
  moss: { accent: "#3E7A6F", soft: "#DFECE8", from: "#4B877C", to: "#3A7267", ink: "#2E5D55" },
  olive: { accent: "#66733A", soft: "#ECEEDD", from: "#737F45", to: "#606C35", ink: "#4F5A2B" },
  stone: { accent: "#55605A", soft: "#E8EAE5", from: "#626D66", to: "#4F5A54", ink: "#3D4741" },
} satisfies Record<string, ProjectTheme>;

export type ColorName = keyof typeof colorThemes;
