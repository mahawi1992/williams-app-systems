import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

/**
 * Router factory (skeleton organ).
 *
 * Start's Vite plugin imports this via `#tanstack-router-entry` and
 * calls `getRouter()` for both SSR and hydration. Guards and scroll
 * behavior land in OS 0.9.
 */
export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
  });
}
