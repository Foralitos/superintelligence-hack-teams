// Quién entra a la beta cerrada. Dos formas de aprobar a alguien:
// 1) su correo en BETA_ALLOWED_EMAILS (lista separada por comas, en Vercel), o
// 2) `betaAccess: true` en su documento de usuario en Mongo.
// Cualquiera puede iniciar sesión; sin aprobación queda en lista de espera.

function allowedEmails() {
  return (process.env.BETA_ALLOWED_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function hasBetaAccess(user) {
  if (!user) return false;
  if (user.betaAccess) return true;
  const email = (user.email || "").toLowerCase();
  return email !== "" && allowedEmails().includes(email);
}
