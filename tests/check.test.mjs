import test from "node:test";
import assert from "node:assert/strict";
import { parsePaper, blindSheet, promptFor, readReply, checkPaper, LETTERS } from "../core/check.js";

const paper = `1. 2 + 2 = ?
A) 3
B) 4
C) 5
Answer: B

2. Which is a prime number?
A) 2
B) 4
C) 3
Answer: A`;

// A fake solver that knows the truly correct option texts.
const solver = (truth) => async (prompt) => JSON.parse(prompt.slice(prompt.indexOf("[{"))).map((q) => ({
  id: q.id, correct: q.options.filter((o) => (truth[q.id] || []).includes(o.text)).map((o) => o.letter), reason: "r" }));

test("parses questions and reports bad blocks", () => {
  const { questions, errors } = parsePaper(paper + "\n\nOnly a line");
  assert.equal(questions.length, 2);
  assert.deepEqual(questions[0], { id: 1, q: "2 + 2 = ?", options: ["3", "4", "5"], key: 1 });
  assert.equal(errors.length, 1);
});

test("the blind sheet never carries the key, and replies map back", () => {
  const { questions } = parsePaper(paper);
  for (let seed = 1; seed < 40; seed++) {
    const sheet = blindSheet(questions, seed);
    assert.ok(!promptFor(sheet).includes("Answer"));
    const letter = LETTERS[sheet[0].order.indexOf(1)];
    assert.deepEqual(readReply(sheet, [{ id: 1, correct: [letter] }]).get(1).picks, [1]);
  }
  assert.equal(readReply(blindSheet(questions, 1), [{ id: 1, correct: ["Z"] }, { id: 9, correct: [] }]).size, 0);
});

test("code decides the verdicts", async () => {
  const { questions } = parsePaper(paper);
  const v = async (truth) => (await checkPaper({ questions }, solver(truth))).map((r) => r.verdict);
  assert.deepEqual(await v({ 1: ["4"], 2: ["2"] }), ["OK", "OK"]);
  assert.deepEqual(await v({ 1: ["5"], 2: ["2", "3"] }), ["WRONG_KEY", "TWO_CORRECT"]);
  assert.deepEqual(await v({ 1: [], 2: ["2"] }), ["NO_CORRECT", "OK"]);
});

test("a translation that changes the answer is flagged", async () => {
  const { questions } = parsePaper(paper);
  const other = questions.map((q) => ({ ...q, q: q.q + " (bn)" }));
  const ask = async (prompt) => solver(prompt.includes("(bn)") ? { 1: ["5"], 2: ["2"] } : { 1: ["4"], 2: ["2"] })(prompt);
  const r = await checkPaper({ questions, other }, ask);
  assert.deepEqual(r.map((x) => x.verdict), ["VERSIONS_DIFFER", "OK"]);
});

test("failed or partial runs are never reported as fine", async () => {
  const { questions } = parsePaper(paper);
  let n = 0;
  const flaky = async (p) => { if (n++ > 1) throw new Error("429"); return solver({ 1: ["4"], 2: ["2"] })(p); };
  assert.deepEqual((await checkPaper({ questions }, flaky)).map((r) => r.verdict), ["NOT_CHECKED", "NOT_CHECKED"]);
  await assert.rejects(checkPaper({ questions }, async () => { throw new Error("bad key"); }), /bad key/);
  await assert.rejects(checkPaper({ questions, other: [questions[0]] }, flaky), /same questions/);
});
