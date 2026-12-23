import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/book-a-demo")({
  head: () => ({ meta: [{ title: "Book a demo | growX CRM" }] }),
  component: BookADemo,
});

function BookADemo() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <h1 className="text-4xl font-semibold tracking-tight text-foreground">Book a demo</h1>
    </main>
  );
}
