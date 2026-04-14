import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/sign-in")({
  component: SignIn,
});

function SignIn() {
  return (
    <main className="p-8">
      <h1 className="text-xl font-semibold">Sign in</h1>
      <p className="mt-2 text-sm opacity-70">
        (immune organ — implemented in OS 0.4)
      </p>
    </main>
  );
}
