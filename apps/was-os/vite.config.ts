import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * TanStack Start (Vite plugin, Start >= 1.120).
 *
 * We use `app/` as the source directory to honor the WAS OS scaffold
 * layout (see the parent issue). Entry files (`app/router.tsx`,
 * `app/client.tsx`, `app/server.tsx`, `app/start.tsx`) are the
 * minimum set required by the Start plugin.
 */
export default defineConfig({
  plugins: [
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      srcDirectory: "app",
    }),
    react(),
  ],
});
