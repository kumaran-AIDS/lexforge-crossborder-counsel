import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/lex/ui";

export const Route = createFileRoute("/_authenticated/compare")({
  head: () => ({ meta: [{ title: "Jurisdiction Comparison — LexForge" }, { name: "description", content: "Jurisdiction Comparison on LexForge." }, { property: "og:title", content: "Jurisdiction Comparison — LexForge" }, { property: "og:description", content: "Jurisdiction Comparison on LexForge." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageHeader title="Jurisdiction Comparison" subtitle="This screen is being built." />
      <Panel><p className="text-muted-foreground">Coming next.</p></Panel>
    </div>
  ),
});
