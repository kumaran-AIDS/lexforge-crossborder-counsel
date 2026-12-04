import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/lex/ui";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: "Profile & Settings — LexForge" }, { name: "description", content: "Profile & Settings on LexForge." }, { property: "og:title", content: "Profile & Settings — LexForge" }, { property: "og:description", content: "Profile & Settings on LexForge." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <div>
      <PageHeader title="Profile & Settings" subtitle="This screen is being built." />
      <Panel><p className="text-muted-foreground">Coming next.</p></Panel>
    </div>
  ),
});
