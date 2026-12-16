// El juez de Chamby: decide qué casilla pendiente queda cumplida por una
// evidencia de trabajo (un commit o un archivo guardado). Aquí se valida lo que
// manda la app y se arma la pregunta al modelo; la app nunca manda la pregunta,
// así esta ruta no sirve para otra cosa.

const JUDGE_ENDPOINT = "https://api.typesafe.ai/v1/systemone";
const JUDGE_MODEL = "jev-latest";
const JUDGE_TIMEOUT_MS = 8000;

export const LIMITS = {
  tasks: 30,
  itemsTotal: 60,
  textLength: 300,
  files: 15,
  evidenceBytes: 4096,
};

const NONE_KEY = "ninguna";
const EVIDENCE_KINDS = {
  commit: "commit de git",
  file_saved: "archivo guardado",
};

function cleanText(value, maxLength = LIMITS.textLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

// Regresa { evidence, tasks } limpios, o { error } si la forma no es la esperada.
export function parseJudgeRequest(body) {
  if (!body || typeof body !== "object") return { error: "Invalid body" };

  const rawEvidence = body.evidence;
  if (!rawEvidence || !EVIDENCE_KINDS[rawEvidence.kind]) {
    return { error: "Invalid evidence" };
  }
  if (JSON.stringify(rawEvidence).length > LIMITS.evidenceBytes) {
    return { error: "Evidence too large" };
  }

  const evidence = { tipo: EVIDENCE_KINDS[rawEvidence.kind] };
  if (rawEvidence.kind === "commit") {
    evidence.repositorio = cleanText(rawEvidence.repo, 100);
    evidence.mensaje = cleanText(rawEvidence.message, 1000);
    evidence.archivos_cambiados = (Array.isArray(rawEvidence.files) ? rawEvidence.files : [])
      .slice(0, LIMITS.files)
      .map((file) => cleanText(file, 200))
      .filter(Boolean);
    if (!evidence.mensaje) return { error: "Invalid evidence" };
  } else {
    evidence.archivo = cleanText(rawEvidence.fileName, 200);
    evidence.carpeta = cleanText(rawEvidence.folder, 100);
    if (!evidence.archivo) return { error: "Invalid evidence" };
  }

  if (!Array.isArray(body.tasks) || body.tasks.length === 0 || body.tasks.length > LIMITS.tasks) {
    return { error: "Invalid tasks" };
  }
  const tasks = [];
  let itemsTotal = 0;
  for (const rawTask of body.tasks) {
    const title = cleanText(rawTask?.title);
    const items = (Array.isArray(rawTask?.items) ? rawTask.items : [])
      .map((item) => ({ id: cleanText(item?.id, 100), text: cleanText(item?.text) }))
      .filter((item) => item.id && item.text);
    if (!title || items.length === 0) continue;
    itemsTotal += items.length;
    tasks.push({ title, items });
  }
  if (tasks.length === 0 || itemsTotal > LIMITS.itemsTotal) {
    return { error: "Invalid tasks" };
  }
  return { evidence, tasks };
}

// Pregunta al modelo y regresa { items: [{ id, probability }], none, model }.
// Lanza un error si el modelo no está configurado o no responde.
export async function askJudge({ evidence, tasks }) {
  const apiKey = process.env.TYPESAFE_API_KEY;
  if (!apiKey) throw new Error("TYPESAFE_API_KEY is not set");

  // Las opciones llevan llaves propias (c0, c1…) que se traducen de vuelta a
  // los ids de la app, para que nada de lo que mande el cliente sea una llave.
  const criteria = {};
  const itemIdByKey = {};
  let optionIndex = 0;
  for (const task of tasks) {
    for (const item of task.items) {
      const key = `c${optionIndex++}`;
      criteria[key] = `${task.title}: ${item.text}`;
      itemIdByKey[key] = item.id;
    }
  }
  criteria[NONE_KEY] = "La evidencia no demuestra que alguna casilla quedó terminada";

  const response = await fetch(JUDGE_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: JUDGE_MODEL,
      state: { evidencia_de_trabajo: evidence },
      questions: {
        casilla: {
          type: "choice",
          instructions:
            "¿Qué casilla pendiente queda cumplida (terminada) por esta evidencia? Elige ninguna si la evidencia no demuestra que alguna casilla quedó hecha.",
          criteria,
        },
      },
    }),
    signal: AbortSignal.timeout(JUDGE_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`Judge responded ${response.status}`);
  }

  const data = await response.json();
  const probabilities = data?.answers?.casilla?.probabilities;
  if (!probabilities) throw new Error("Judge response without probabilities");

  return {
    items: Object.entries(itemIdByKey).map(([key, id]) => ({
      id,
      probability: Number(probabilities[key]) || 0,
    })),
    none: Number(probabilities[NONE_KEY]) || 0,
    model: data.model || JUDGE_MODEL,
  };
}
