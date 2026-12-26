import { parsePaper, checkPaper, LETTERS } from "./core/check.js";
import { geminiAsker } from "./core/gemini.js";
import { createDesk } from "./desk.js";
import { SAMPLE, SAMPLE_BN } from "./sample.js";

const $ = (s) => document.querySelector(s);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n; };
const SHORT = { VERSIONS_DIFFER: "VERSIONS DIFFER", WRONG_KEY: "WRONG KEY?", TWO_CORRECT: "TWO ANSWERS", NO_CORRECT: "NO ANSWER", REVIEW: "READ AGAIN", NOT_CHECKED: "NOT CHECKED" };
const say = (t) => { $("#status").textContent = t; };

$("#paper").value = SAMPLE; $("#other").value = SAMPLE_BN;
let desk = null;
await document.fonts.ready;
try { desk = createDesk($("#desk")); desk.set(parsePaper(SAMPLE).questions.length); } catch (e) { console.warn("3D view unavailable", e); $(".stage").hidden = true; }

function optionList(q, tally) {
  const ul = el("ul", undefined, "opts");
  q.options.forEach((text, i) => {
    const li = el("li", undefined, q.key === i ? "key-opt" : "");
    const bar = el("span", undefined, "bar"), fill = el("i"); fill.style.width = `${Math.round(tally.share[i] * 100)}%`; bar.append(fill);
    li.append(el("span", `${LETTERS[i]}) ${text}`), bar, el("span", `${Math.round(tally.share[i] * tally.n)}/${tally.n}`));
    ul.append(li);
  });
  return ul;
}
function show(questions, other, results) {
  const flagged = results.filter((r) => r.flag);
  desk?.set(results.length);
  results.forEach((r, i) => setTimeout(() => desk?.mark(i, r.flag, SHORT[r.verdict]), i * 120));
  say(flagged.length ? `${flagged.length} of ${results.length} questions need your eyes.` : `No problem found in ${results.length} questions.`);
  const cards = flagged.map((r) => {
    const i = r.id - 1, card = el("article", undefined, "q flag");
    card.append(el("h3", `Q${r.id}. ${questions[i].q}`), el("div", r.label, "verdict"), el("small", "How often the AI accepted each option:"), optionList(questions[i], r.main));
    if (r.other) card.append(el("h3", other[i].q), optionList(other[i], r.other));
    if (r.reason) card.append(el("p", `AI's reason: ${r.reason}`, "hint"));
    if (r.other && r.otherReason) card.append(el("p", `Second version: ${r.otherReason}`, "hint"));
    return card;
  });
  const fine = results.filter((r) => !r.flag);
  if (fine.length) cards.push(el("p", `No problem found: ${fine.map((r) => "Q" + r.id).join(", ")}`, "ok-list"));
  $("#results").replaceChildren(...cards);
}

const lock = (on) => { $("#run").disabled = $("#recorded").disabled = on; desk?.busy(on); };

$("#recorded").addEventListener("click", async () => {
  lock(true);
  try {
    const res = await fetch("./recorded.json");
    if (!res.ok) throw new Error("No recorded run has been published yet.");
    const data = await res.json(), s = data.summary;
    show(data.questions, data.other, data.results);
    say(`Recorded ${data.date.slice(0, 10)} with ${data.model}: caught ${s.caught} of ${s.planted} planted errors, ${s.falseAlarms} false alarms on ${s.clean} clean questions.`);
  } catch (e) { say(e.message); }
  lock(false);
});

$("#form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const main = parsePaper($("#paper").value), second = $("#other").value.trim() ? parsePaper($("#other").value) : null;
  const errors = [...main.errors, ...(second?.errors || []).map((e) => "Second version, " + e)];
  if (errors.length) return say(errors[0]);
  if (!main.questions.length || main.questions.length > 40) return say("Paste between 1 and 40 questions.");
  if (!$("#key").value.trim()) return say("Add your Gemini API key, or see the recorded run.");
  second?.questions.forEach((q, i) => { q.key = main.questions[i]?.key ?? null; });
  lock(true); $("#results").replaceChildren(); desk?.set(main.questions.length);
  try {
    const results = await checkPaper({ questions: main.questions, other: second?.questions }, geminiAsker($("#key").value.trim()),
      { onProgress: (a, b) => say(`The AI is sitting your paper: ${a} of ${b}`) });
    show(main.questions, second?.questions, results);
  } catch (e) { say(e.message); }
  lock(false);
});
