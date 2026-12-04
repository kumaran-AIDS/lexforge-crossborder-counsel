import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/lex/Logo";
import { ThemeToggle } from "@/components/lex/ThemeToggle";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "LexForge — Cross-Jurisdictional Legal Intelligence" }, { name: "description", content: "AI-powered legal research across India, USA and UK." }, { property: "og:title", content: "LexForge — Cross-Jurisdictional Legal Intelligence" }, { property: "og:description", content: "AI-powered legal research across India, USA and UK." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-hero text-sidebar-foreground">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <header className="relative mx-auto flex max-w-7xl items-center justify-between p-6">
        <Logo />
        <div className="flex items-center gap-2"><ThemeToggle /><Button asChild variant="outline"><Link to="/auth">Sign in</Link></Button></div>
      </header>
      <section className="relative mx-auto max-w-4xl px-6 pt-24 text-center animate-rise">
        <p className="text-xs font-semibold tracking-[0.3em] text-primary">INDIA · USA · UK</p>
        <h1 className="mt-6 font-display text-6xl font-semibold leading-tight sm:text-7xl">The law of three nations, <span className="text-gradient-gold">forged into one answer.</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-sidebar-foreground/70">Research, compare and analyse statutes, regulations and judgments across jurisdictions with AI built for legal precision.</p>
        <Button asChild size="lg" className="mt-10 bg-gradient-gold shadow-gold"><Link to="/auth">Get started</Link></Button>
      </section>
    </div>
  );
}
