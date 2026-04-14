import type { Config } from "tailwindcss";

/**
 * Tailwind config for the was-os app shell.
 * Theme tokens come from @was-os/kit/theme (skin organ).
 */
export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "../../packages/was-kit/src/theme/**/*.{ts,tsx}",
    "../../packages/was-kit/src/cedar/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
