import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";

const MODEL = "openai/gpt-6.1-sol" as const;

type Input = NonNullable<Parameters<typeof streamResponse<typeof MODEL>>[0]["input"]>;

async function collect(payload: Parameters<typeof streamResponse<typeof MODEL>>[0]) {
  try {
    const stream = await streamResponse(payload);
    let text = "";
    for await (const ev of stream) {
      if (ev.type === "response.output_text.delta") text += ev.delta;
    }
    return text;
  } catch (e) {
    if (e instanceof GatewayError) {
      console.error("AI gateway error", e.code, e.httpStatus, e.ids);
      if (e.httpStatus === 402) throw new Error("AI credits are exhausted. Please top up to continue.");
      if (e.httpStatus === 429) throw new Error("The AI service is busy. Please try again in a moment.");
      throw new Error("The AI service could not complete this request.");
    }
    throw e;
  }
}

export function runText(instructions: string, input: Input) {
  return collect({ model: MODEL, instructions, input });
}

export async function runJSON<T>(
  instructions: string,
  input: Input,
  name: string,
  schema: Record<string, unknown>,
): Promise<T> {
  const text = await collect({
    model: MODEL,
    instructions,
    input,
    text: { format: { type: "json_schema", name, schema, strict: true } },
  });
  return JSON.parse(text) as T;
}

export const LEGAL_SYSTEM =
  "You are LexForge, an expert cross-jurisdictional legal research assistant covering India, the United States and the United Kingdom. Be precise, neutral and cite real statutes, sections and leading cases (e.g. 'Indian Contract Act, 1872, s.10'; 'Carlill v Carbolic Smoke Ball Co [1893] 1 QB 256'). Never invent citations; if unsure, say so. Always note this is general information, not legal advice.";
