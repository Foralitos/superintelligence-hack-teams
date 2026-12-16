import { NextResponse } from "next/server";
import connectMongo from "@/libs/mongoose";
import User from "@/models/User";
import { readAppToken } from "@/libs/appToken";

// La llama la app de Mac con `Authorization: Bearer <pase>`.
// Regresa quién es. Cualquier cuenta con sesión tiene acceso; `hasAccess` se
// conserva en la respuesta porque la app lo lee.
// Las rutas /api quedan fuera del middleware: aquí solo cuenta el pase.
export async function GET(req) {
  const payload = await readAppToken(req);
  if (!payload) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  try {
    await connectMongo();
    const user = await User.findById(payload.sub);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Los campos se leen explícitos: el plugin toJSON quita `email` (privado).
    return NextResponse.json({
      email: user.email,
      name: user.name || null,
      hasAccess: true,
    });
  } catch (error) {
    console.error("entitlement error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
