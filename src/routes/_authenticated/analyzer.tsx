import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/lex/ui";

export const Route = createFileRoute("/_authenticated/analyzer")({
  head: () => ({ meta: [{ title: "Document Analyzer — LexForge" }, { name: "description", content: "Document Analyzer on LexForge." }, { property: "og:title", content: "Document Analyzer — LexForge" }, { property: "og:description", content: "Document Analyzer on LexForge." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageHeader title="Document Analyzer" subtitle="This screen is being built." />
      <Panel><p className="text-muted-foreground">Coming next.</p></Panel>
    </div>
  ),
});
