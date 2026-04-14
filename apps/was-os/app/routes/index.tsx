import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">WAS OS</h1>
      <p className="mt-2 text-sm opacity-70">
        Williams App Systems — scaffold. The body is assembled.
      </p>
    </main>
  );
}
