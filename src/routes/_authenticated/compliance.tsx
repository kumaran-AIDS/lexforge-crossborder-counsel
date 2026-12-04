import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/lex/ui";

export const Route = createFileRoute("/_authenticated/compliance")({
  head: () => ({ meta: [{ title: "Compliance Checker — LexForge" }, { name: "description", content: "Compliance Checker on LexForge." }, { property: "og:title", content: "Compliance Checker — LexForge" }, { property: "og:description", content: "Compliance Checker on LexForge." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageHeader title="Compliance Checker" subtitle="This screen is being built." />
      <Panel><p className="text-muted-foreground">Coming next.</p></Panel>
    </div>
  ),
});
