import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "growX CRM" },
      {
        name: "description",
        content: "The growX CRM website is being built here.",
      },
      { property: "og:title", content: "growX CRM" },
      {
        property: "og:description",
        content: "The growX CRM website is being built here.",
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
      <div className="flex flex-col items-center gap-6">
        <img src="/brand/growx-crm-logo.svg" alt="growX CRM" width={260} />
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          The website is being built here
        </h1>
      </div>
    </main>
  );
}
