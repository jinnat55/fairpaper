// Runs the planted-error set against the real model and saves what happened, misses included.
import { writeFileSync } from "node:fs";
import rows from "./set.mjs";
import { checkPaper } from "../core/check.js";
import { geminiAsker, MODEL } from "../core/gemini.js";

const key = process.env.GEMINI_API_KEY;
if (!key) { console.error("Set GEMINI_API_KEY first."); process.exit(1); }
const questions = rows.map(([q, options, k], i) => ({ id: i + 1, q, options, key: k }));
const other = rows.map(([, , k, q, options], i) => ({ id: i + 1, q, options, key: k }));
const ask = geminiAsker(key);
let calls = 0;
const paced = async (p) => { if (calls++) await new Promise((r) => setTimeout(r, 6000)); return ask(p); };
const results = await checkPaper({ questions, other }, paced, { onProgress: (a, b) => console.log(`run ${a}/${b}`) });
const scored = results.map((r, i) => ({ ...r, planted: rows[i][5] }));
const bad = scored.filter((r) => r.planted !== "OK"), good = scored.filter((r) => r.planted === "OK");
const summary = {
  questions: scored.length, planted: bad.length,
  caught: bad.filter((r) => r.flag).length, caughtWithRightReason: bad.filter((r) => r.verdict === r.planted).length,
  clean: good.length, falseAlarms: good.filter((r) => r.flag).length,
  notChecked: scored.filter((r) => r.verdict === "NOT_CHECKED").length,
};
const out = { model: MODEL, date: new Date().toISOString(), runsPerVersion: 5, summary, questions, other, results: scored };
writeFileSync(new URL("../site/recorded.json", import.meta.url), JSON.stringify(out, null, 1));
console.log(summary);
for (const r of scored) if (r.verdict !== r.planted) console.log(`Q${r.id}: planted ${r.planted}, got ${r.verdict}`);
