import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";

/**
 * Root route — the skeleton organ.
 *
 * Structural only: HTML shell, global providers, and an <Outlet /> for
 * child routes. No business logic here — that belongs in brain.
 */
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "WAS OS" },
    ],
  }),
  component: RootLayout,
});

function RootLayout() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div id="was-os-root">
          <Outlet />
        </div>
        <Scripts />
      </body>
    </html>
  );
}
