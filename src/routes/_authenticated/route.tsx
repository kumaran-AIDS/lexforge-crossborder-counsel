import { Outlet, createFileRoute, redirect, Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  LayoutDashboard, MessageSquareText, Columns3, Search, FileSearch, ShieldCheck, Shield, Settings, LogOut, Menu, ChevronsLeft,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/lex/Logo";
import { ThemeToggle } from "@/components/lex/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useAccount } from "@/hooks/use-account";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
  },
  component: AppLayout,
});

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/assistant", label: "AI Legal Assistant", icon: MessageSquareText },
  { to: "/compare", label: "Jurisdiction Comparison", icon: Columns3 },
  { to: "/research", label: "Legal Research", icon: Search },
  { to: "/analyzer", label: "Document Analyzer", icon: FileSearch },
  { to: "/compliance", label: "Compliance Checker", icon: ShieldCheck },
] as const;

function NavList({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { data } = useAccount();
  const items = [
    ...NAV,
    ...(data?.isAdmin ? [{ to: "/admin", label: "Admin", icon: Shield } as const] : []),
    { to: "/settings", label: "Profile & Settings", icon: Settings } as const,
  ];
  return (
    <nav className="flex flex-col gap-1">
      {items.map((it) => {
        const active = path === it.to;
        return (
          <Link
            key={it.to}
            to={it.to}
            onClick={onNavigate}
            title={it.label}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              active && "bg-sidebar-accent text-sidebar-primary shadow-[inset_3px_0_0_var(--sidebar-primary)]",
            )}
          >
            <it.icon className="size-4 shrink-0" />
            {!collapsed && <span className="truncate">{it.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data } = useAccount();
  const name = data?.profile?.full_name || data?.user.email || "";

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const sidebarInner = (c: boolean, onNav?: () => void) => (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="flex items-center justify-between text-sidebar-foreground">
        <Logo compact={c} />
      </div>
      <NavList collapsed={c} {...(onNav ? { onNavigate: onNav } : {})} />
      <div className="mt-auto flex flex-col gap-2">
        {!c && (
          <div className="rounded-lg border border-sidebar-border p-3 text-xs text-sidebar-foreground/70">
            <div className="truncate font-semibold text-sidebar-foreground">{name}</div>
            <div>{data?.isAdmin ? "Administrator" : "Member"}</div>
          </div>
        )}
        <button
          onClick={signOut}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent"
        >
          <LogOut className="size-4" /> {!c && "Sign out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background">
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r border-sidebar-border bg-sidebar transition-all duration-300 lg:block",
          collapsed ? "w-[76px]" : "w-64",
        )}
      >
        {sidebarInner(collapsed)}
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72 border-sidebar-border bg-sidebar p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          {sidebarInner(false, () => setOpen(false))}
        </SheetContent>
      </Sheet>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur-md">
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu className="size-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden lg:inline-flex" aria-label="Collapse sidebar" onClick={() => setCollapsed((v) => !v)}>
            <ChevronsLeft className={cn("size-5 transition-transform", collapsed && "rotate-180")} />
          </Button>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <Link to="/settings" className="grid size-9 place-items-center rounded-full bg-gradient-gold text-sm font-bold text-primary-foreground">
              {(name[0] ?? "U").toUpperCase()}
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
