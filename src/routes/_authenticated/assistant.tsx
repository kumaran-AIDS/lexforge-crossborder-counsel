import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/lex/ui";

export const Route = createFileRoute("/_authenticated/assistant")({
  head: () => ({ meta: [{ title: "AI Legal Assistant — LexForge" }, { name: "description", content: "AI Legal Assistant on LexForge." }, { property: "og:title", content: "AI Legal Assistant — LexForge" }, { property: "og:description", content: "AI Legal Assistant on LexForge." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageHeader title="AI Legal Assistant" subtitle="This screen is being built." />
      <Panel><p className="text-muted-foreground">Coming next.</p></Panel>
    </div>
  ),
});
