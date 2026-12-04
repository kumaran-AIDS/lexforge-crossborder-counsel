import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/lex/ui";

export const Route = createFileRoute("/_authenticated/research")({
  head: () => ({ meta: [{ title: "Legal Research — LexForge" }, { name: "description", content: "Legal Research on LexForge." }, { property: "og:title", content: "Legal Research — LexForge" }, { property: "og:description", content: "Legal Research on LexForge." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageHeader title="Legal Research" subtitle="This screen is being built." />
      <Panel><p className="text-muted-foreground">Coming next.</p></Panel>
    </div>
  ),
});
