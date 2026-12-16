import { SignJWT, jwtVerify } from "jose";

// Firma y verifica el pase que recibe la app de Mac por el enlace chamby://
// y que después presenta (Bearer) en /api/app/*. Solo IDENTIFICA al usuario
// (sub = id de Mongo); el acceso se lee en vivo de la base en cada llamada,
// así que aprobar o quitar a alguien no requiere que vuelva a iniciar sesión.
// Se firma con APP_TOKEN_SECRET (HS256), separado de NEXTAUTH_SECRET.

const ISSUER = "chamby-web";
const AUDIENCE = "chamby-app";

function getSecret() {
  const secret = process.env.APP_TOKEN_SECRET;
  if (!secret) throw new Error("APP_TOKEN_SECRET is not set");
  return new TextEncoder().encode(secret);
}

export async function signAppToken({ userId, email }) {
  return await new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime("180d")
    .sign(getSecret());
}

export async function verifyAppToken(token) {
  const { payload } = await jwtVerify(token, getSecret(), {
    issuer: ISSUER,
    audience: AUDIENCE,
  });
  return payload; // { sub, email, iat, exp, ... }
}

// Lee y verifica el pase del encabezado Authorization. Regresa el payload o null.
export async function readAppToken(req) {
  const authorization = req.headers.get("authorization") || "";
  const token = authorization.startsWith("Bearer ")
    ? authorization.slice(7).trim()
    : "";
  if (!token) return null;
  try {
    return await verifyAppToken(token);
  } catch {
    return null;
  }
}
