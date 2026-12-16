import { redirect } from "next/navigation";
import { auth } from "@/libs/auth";
import { signAppToken } from "@/libs/appToken";
import AppAuthRedirect from "./AppAuthRedirect";

export const metadata = {
  title: "Chamby",
  robots: { index: false, follow: false },
};

// Entrada del inicio de sesión de la app de Mac. La app abre esta URL en el
// navegador. Sin sesión, pasa por el login de NextAuth (Google o link al
// correo). Con sesión, firma un pase y lo regresa a la app por el enlace
// chamby:// (eso se hace del lado del cliente).
export default async function AppAuthPage({ searchParams }) {
  const session = await auth();
  const params = await searchParams;
  const state = typeof params?.state === "string" ? params.state : "";
  // La app manda su idioma para que esta página salga igual que ella.
  const lang = params?.lang === "es" ? "es" : "en";

  if (!session?.user?.id) {
    // `state` se conserva en la vuelta por el login para que llegue al enlace.
    const callbackUrl = `/app-auth?lang=${lang}${
      state ? `&state=${encodeURIComponent(state)}` : ""
    }`;
    redirect(`/api/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  const token = await signAppToken({
    userId: session.user.id,
    email: session.user.email,
  });

  return (
    <AppAuthRedirect
      token={token}
      state={state}
      email={session.user.email}
      lang={lang}
    />
  );
}
