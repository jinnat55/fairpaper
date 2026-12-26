import { SCHEMA } from "./check.js";

export const MODEL = "gemini-3.5-flash-lite";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function geminiAsker(key, { model = MODEL, fetchFn = fetch, pause = wait } = {}) {
  return async (prompt) => {
    for (let attempt = 0; ; attempt++) {
      const res = await fetchFn(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", responseSchema: SCHEMA, temperature: 1 } }),
      });
      if (res.ok) {
        const data = await res.json();
        return JSON.parse(data.candidates[0].content.parts.map((p) => p.text || "").join(""));
      }
      if ((res.status === 429 || res.status >= 500) && attempt < 3) { await pause(15000 * (attempt + 1)); continue; }
      const detail = await res.json().then((d) => d.error?.message, () => "");
      throw new Error(`Gemini answered ${res.status}. ${detail || ""}`.trim());
    }
  };
}
