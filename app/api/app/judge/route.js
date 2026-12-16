import { NextResponse } from "next/server";
import connectMongo from "@/libs/mongoose";
import User from "@/models/User";
import Usage from "@/models/Usage";
import { readAppToken } from "@/libs/appToken";
import { hasBetaAccess } from "@/libs/betaAccess";
import { parseJudgeRequest, askJudge } from "@/libs/judge";

// Consultas al juez por usuario y día. Un uso normal son decenas.
const DAILY_LIMIT = 500;

// La llama la app de Mac con `Authorization: Bearer <pase>` cuando un commit o
// un archivo guardado puede cumplir una casilla. Regresa la probabilidad de
// cada casilla. No guarda nada de lo que recibe: solo cuenta la consulta.
export async function POST(req) {
  const payload = await readAppToken(req);
  if (!payload) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }
  const parsed = parseJudgeRequest(body);
  if (parsed.error) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    await connectMongo();
    const user = await User.findById(payload.sub);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    if (!hasBetaAccess(user)) {
      return NextResponse.json({ error: "No beta access" }, { status: 403 });
    }

    const day = new Date().toISOString().slice(0, 10);
    const usage = await Usage.findOneAndUpdate(
      { userId: String(user._id), day },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );
    if (usage.count > DAILY_LIMIT) {
      return NextResponse.json({ error: "Daily limit reached" }, { status: 429 });
    }
  } catch (error) {
    console.error("judge access error:", error.message);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }

  try {
    return NextResponse.json(await askJudge(parsed));
  } catch (error) {
    // Sin el contenido de la consulta en el log.
    console.error("judge error:", error.message);
    return NextResponse.json({ error: "Judge unavailable" }, { status: 502 });
  }
}
