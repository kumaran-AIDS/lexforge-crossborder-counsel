import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { LEGAL_SYSTEM, runJSON, runText } from "./ai.server";
import type { AnalysisResult, ComparisonResult, ComplianceResult, ResearchResult } from "./legal-types";

const str = { type: "string" } as const;
const risk = { type: "string", enum: ["low", "medium", "high"] } as const;
const obj = (properties: Record<string, unknown>) => ({
  type: "object",
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});
const arr = (items: unknown) => ({ type: "array", items });

export const askAssistant = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ question: z.string().min(2).max(4000) }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: history } = await supabase
      .from("chat_messages")
      .select("role, content")
      .order("created_at", { ascending: false })
      .limit(12);
    const past = (history ?? []).reverse().map((m) => ({
      role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: m.content,
    }));
    const { error: e1 } = await supabase
      .from("chat_messages")
      .insert({ user_id: userId, role: "user", content: data.question });
    if (e1) throw new Error("Could not save your message.");
    const answer = await runText(
      LEGAL_SYSTEM +
        " Answer in Markdown with headings where useful, and finish with a '**Citations**' list.",
      [...past, { role: "user", content: data.question }],
    );
    const { error: e2 } = await supabase
      .from("chat_messages")
      .insert({ user_id: userId, role: "assistant", content: answer });
    if (e2) throw new Error("Could not save the answer.");
    return { answer };
  });

export const clearChat = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { error } = await context.supabase.from("chat_messages").delete().eq("user_id", context.userId);
    if (error) throw new Error("Could not clear the conversation.");
    return { ok: true };
  });

async function save(
  context: { supabase: any; userId: string },
  kind: string,
  title: string,
  payload: unknown,
) {
  const { error } = await context.supabase
    .from("saved_items")
    .insert({ user_id: context.userId, kind, title: title.slice(0, 160), payload });
  if (error) console.error("save failed", error.message);
}

export const compareLaws = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ topic: z.string().min(2).max(300) }).parse(d))
  .handler(async ({ data, context }) => {
    const result = await runJSON<ComparisonResult>(
      LEGAL_SYSTEM + " Produce a side-by-side comparison of 6-8 key aspects for India, USA (federal, noting key state variance) and UK (England & Wales unless noted). Keep each cell under 45 words.",
      `Compare the law on: ${data.topic}`,
      "comparison",
      obj({ summary: str, rows: arr(obj({ aspect: str, india: str, usa: str, uk: str })), citations: arr(str) }),
    );
    await save(context, "comparison", data.topic, { topic: data.topic, result });
    return result;
  });

export const searchLaw = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z.object({ query: z.string().min(2).max(300), jurisdiction: z.string().max(40), type: z.string().max(40) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const result = await runJSON<ResearchResult>(
      LEGAL_SYSTEM + " Return 6-8 real, verifiable legal sources (acts, regulations, provisions, court judgments) relevant to the query. Use accurate citations and years.",
      `Query: ${data.query}\nJurisdiction filter: ${data.jurisdiction}\nSource type filter: ${data.type}`,
      "research",
      obj({
        results: arr(
          obj({
            title: str,
            type: { type: "string", enum: ["Act", "Regulation", "Judgment", "Provision"] },
            jurisdiction: str,
            citation: str,
            year: str,
            summary: str,
          }),
        ),
      }),
    );
    await save(context, "research", data.query, { ...data, result });
    return result;
  });

export const checkCompliance = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        industry: z.string().min(2).max(120),
        jurisdictions: z.array(z.string().max(20)).min(1).max(3),
        description: z.string().min(10).max(4000),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    const result = await runJSON<ComplianceResult>(
      LEGAL_SYSTEM + " Act as a compliance auditor. List 6-10 legal requirements across the selected jurisdictions, judge from the description whether each is met, partial or a gap, rate the regulatory risk, give a concrete action and a citation. score is 0-100 overall compliance.",
      `Industry: ${data.industry}\nJurisdictions: ${data.jurisdictions.join(", ")}\nBusiness description and current practices:\n${data.description}`,
      "compliance",
      obj({
        score: { type: "number" },
        summary: str,
        items: arr(
          obj({
            requirement: str,
            jurisdiction: str,
            status: { type: "string", enum: ["met", "partial", "gap"] },
            risk,
            action: str,
            citation: str,
          }),
        ),
      }),
    );
    await save(context, "compliance", `${data.industry} — ${data.jurisdictions.join(", ")}`, { ...data, result });
    return result;
  });

export const analyzeDocument = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        fileName: z.string().max(200),
        jurisdiction: z.string().max(40),
        text: z.string().max(120000).optional(),
        pdfBase64: z.string().max(14_000_000).optional(),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    const instr =
      LEGAL_SYSTEM +
      ` Act as a contract analyst. Extract the 5-10 most important clauses (short verbatim excerpt), rate each clause's risk, and identify conflicts with mandatory law in ${data.jurisdiction} and with the other jurisdictions covered, with recommendations.`;
    const prompt = `Analyze the document "${data.fileName}" for governing jurisdiction: ${data.jurisdiction}.`;
    const input = data.pdfBase64
      ? [
          {
            role: "user" as const,
            content: [
              { type: "input_text" as const, text: prompt },
              {
                type: "input_file" as const,
                filename: data.fileName,
                file_data: `data:application/pdf;base64,${data.pdfBase64}`,
              },
            ],
          },
        ]
      : `${prompt}\n\n---\n${data.text ?? ""}`;
    const result = await runJSON<AnalysisResult>(
      instr,
      input,
      "analysis",
      obj({
        summary: str,
        overall_risk: risk,
        clauses: arr(obj({ title: str, excerpt: str, risk, note: str })),
        conflicts: arr(obj({ issue: str, jurisdiction: str, recommendation: str })),
      }),
    );
    await save(context, "document", data.fileName, { fileName: data.fileName, jurisdiction: data.jurisdiction, result });
    return result;
  });
