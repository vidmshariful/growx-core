import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "growX CRM" },
      {
        name: "description",
        content: "growX CRM — a clean starting point for your customer relationship workspace.",
      },
      { property: "og:title", content: "growX CRM" },
      {
        property: "og:description",
        content: "growX CRM — a clean starting point for your customer relationship workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        growX CRM
      </h1>
    </main>
  );
}
