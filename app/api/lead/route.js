import { NextResponse } from "next/server";
import connectMongo from "@/libs/mongoose";
import Lead from "@/models/Lead";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Guarda los correos de la lista de espera de la landing (<WaitlistForm />).
// Un correo repetido regresa 200 igual, para no revelar quién ya está apuntado.
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }
  const lang = body?.lang === "es" ? "es" : "en";

  try {
    await connectMongo();
    await Lead.updateOne({ email }, { $setOnInsert: { email, lang } }, { upsert: true });
    return NextResponse.json({});
  } catch (error) {
    console.error("lead error:", error.message);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
