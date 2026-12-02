import { z } from "zod";

export class AiError extends Error { constructor(msg: string, public status = 500) { super(msg); } }
export const aiConfigured = () => Boolean(process.env.GEMINI_API_KEY);

/** Calls Gemini and returns text. Pass a JSON schema (Gemini subset) to force structured output. */
export async function gemini(prompt: string, opts: { system?: string; schema?: object; temperature?: number } = {}) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new AiError("AI is not configured. Add GEMINI_API_KEY to the server environment.", 503);
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: opts.system ? { parts: [{ text: opts.system }] } : undefined,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature: opts.temperature ?? 0.3, ...(opts.schema ? { responseMimeType: "application/json", responseSchema: opts.schema } : {}) },
    }),
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) throw new AiError(`AI provider error (${res.status}).`, 502);
  const json = await res.json();
  const text: string | undefined = json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("");
  if (!text) throw new AiError("The AI returned an empty response. Try again.", 502);
  return text;
}

export async function geminiJson<T>(prompt: string, schema: object, validator: z.ZodType<T>, system?: string): Promise<T> {
  const text = await gemini(prompt, { schema, system, temperature: 0.2 });
  try { return validator.parse(JSON.parse(text)); } catch { throw new AiError("The AI returned malformed data. Try again.", 502); }
}

export const SYSTEM = "You are CertPath's compliance assistant. Write concise, accurate, professional security and compliance content. Never invent certifications or facts about the user's company that are not provided. If information is missing, say what is missing instead of guessing.";
