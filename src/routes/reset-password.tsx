import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/lex/Logo";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset password — LexForge" },
      { name: "description", content: "Choose a new LexForge password." },
      { property: "og:title", content: "Reset password — LexForge" },
      { property: "og:description", content: "Choose a new LexForge password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Reset,
});

function Reset() {
  const [pw, setPw] = useState("");
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <form
        className="flex w-full max-w-sm flex-col gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const { error } = await supabase.auth.updateUser({ password: pw });
          if (error) { toast.error(error.message); return; }
          toast.success("Password updated.");
          navigate({ to: "/dashboard" });
        }}
      >
        <Logo />
        <h1 className="font-display text-3xl">Set a new password</h1>
        <Input type="password" minLength={8} required placeholder="New password" value={pw} onChange={(e) => setPw(e.target.value)} />
        <Button>Update password</Button>
      </form>
    </div>
  );
}
