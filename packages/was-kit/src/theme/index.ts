/**
 * @was-os/kit/theme — skin organ.
 *
 * Design tokens, CSS variables, dark/light themes. Skin — presentation only.
 *
 * Scaffold placeholder — real implementation lands in its own OS milestone.
 */

export const themeBrickInfo = {
  name: "theme",
  organ: "skin",
  version: "0.1.0",
} as const;

export type ThemeBrickInfo = typeof themeBrickInfo;
