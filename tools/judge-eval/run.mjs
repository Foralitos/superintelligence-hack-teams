// Mide al juez con el banco de casos, en tres mezclas de idioma y con cada redacción.
// Uso (desde la raíz de la landing):  node tools/judge-eval/run.mjs
// Lee TYPESAFE_API_KEY de .env.local. Cada corrida completa son ~190 llamadas.
import fs from "node:fs";

for (const line of fs.readFileSync(".env.local", "utf8").split("\n")) {
  const match = line.match(/^([A-Z_]+)=(.*)$/);
  if (match) process.env[match[1]] = match[2].replace(/^"|"$/g, "");
}
const { parseJudgeRequest, askJudge, PROMPTS } = await import("../../libs/judge.js");
const bank = JSON.parse(fs.readFileSync("tools/judge-eval/cases.json", "utf8"));

// La misma regla que usa la app (JevJudge.swift).
const ASK_THRESHOLD = 0.8;
const ITEM_THRESHOLD = 0.2;

// Qué idioma lleva cada parte en cada mezcla.
const MIXES = {
  "tareas ES / evidencia ES": { tasks: "es", evidence: "es" },
  "tareas EN / evidencia EN": { tasks: "en", evidence: "en" },
  "tareas ES / evidencia EN": { tasks: "es", evidence: "en" },
};

function requestFor(testCase, mix) {
  const evidence = testCase.kind === "commit"
    ? { kind: "commit", repo: testCase.repo, message: testCase.message[mix.evidence], files: testCase.files }
    : { kind: "file_saved", fileName: testCase.fileName[mix.evidence], folder: testCase.folder };
  const tasks = bank.tasks.map((task) => ({
    title: task.title[mix.tasks],
    items: task.items.map((item) => ({ id: item.id, text: item.text[mix.tasks] })),
  }));
  return { evidence, tasks };
}

function proposed(verdict) {
  const byTask = {};
  for (const item of verdict.items) {
    const taskId = item.id.split(".")[0];
    (byTask[taskId] ||= []).push(item);
  }
  const best = Object.entries(byTask)
    .map(([taskId, items]) => ({ taskId, items, sum: items.reduce((total, item) => total + item.probability, 0) }))
    .sort((a, b) => b.sum - a.sum)[0];
  if (!best || best.sum < ASK_THRESHOLD) return [];
  return best.items.filter((item) => item.probability >= ITEM_THRESHOLD).map((item) => item.id);
}

const rows = [];
let calls = 0;
let tokens = 0;
for (const promptName of Object.keys(PROMPTS)) {
  for (const [mixName, mix] of Object.entries(MIXES)) {
    const tally = { aciertos: 0, falsas: 0, omitidas: 0, callado: 0, ms: 0 };
    const failures = [];
    for (const [index, testCase] of bank.cases.entries()) {
      const parsed = parseJudgeRequest(requestFor(testCase, mix));
      if (parsed.error) throw new Error(`caso ${index + 1}: ${parsed.error}`);
      const startedAt = Date.now();
      const verdict = await askJudge(parsed, promptName);
      tally.ms += Date.now() - startedAt;
      calls += 1;
      tokens += verdict.inputTokens;
      const asked = proposed(verdict);
      const expected = new Set(testCase.expected);
      let outcome;
      if (asked.length === 0) outcome = expected.size === 0 ? "callado" : "omitidas";
      else outcome = asked.every((id) => expected.has(id)) ? "aciertos" : "falsas";
      tally[outcome] += 1;
      if (outcome === "falsas" || outcome === "omitidas") {
        failures.push(`${index + 1}:${outcome === "falsas" ? "F" : "O"}[${asked.join(",") || "-"}]`);
      }
    }
    rows.push({ redaccion: promptName, mezcla: mixName, ...tally, ms: Math.round(tally.ms / bank.cases.length), fallos: failures.join(" ") });
  }
}

console.log(`casos: ${bank.cases.length} (22 con casilla, 10 donde toca callarse) · llamadas: ${calls} · tokens de entrada: ${tokens}`);
for (const row of rows) {
  console.log(
    `[${row.redaccion}] ${row.mezcla.padEnd(26)} aciertos ${String(row.aciertos).padStart(2)} · falsas ${row.falsas} · omitidas ${row.omitidas} · callado ${String(row.callado).padStart(2)} · ${row.ms} ms  ${row.fallos}`
  );
}
