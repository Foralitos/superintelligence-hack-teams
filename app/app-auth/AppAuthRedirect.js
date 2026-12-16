"use client";

import { useEffect, useState } from "react";

// Regresa el pase firmado a la app por el esquema chamby://. Se hace en el
// cliente (no con redirect del servidor) porque el salto a un esquema propio
// es más confiable desde window.location. Siempre queda un botón manual.
export default function AppAuthRedirect({ token, state, email }) {
  const [opened, setOpened] = useState(false);

  const deeplink = `chamby://auth?token=${encodeURIComponent(token)}${
    state ? `&state=${encodeURIComponent(state)}` : ""
  }`;

  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = deeplink;
      setOpened(true);
    }, 400);
    return () => clearTimeout(timer);
  }, [deeplink]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-[#070709]">
      <div className="flex max-w-md flex-col items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2597d0]/10 text-2xl text-[#2597d0]">
          ✓
        </span>
        <h1 className="text-3xl font-bold tracking-tight">Sesión iniciada</h1>
        <p className="text-base text-[#070709]/60">
          {email ? `Entraste como ${email}. ` : ""}
          {opened
            ? "Regresando a Chamby; ya puedes cerrar esta pestaña."
            : "Abriendo Chamby…"}
        </p>
        <a
          href={deeplink}
          className="mt-2 rounded-full bg-[#2597d0] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Abrir Chamby
        </a>
      </div>
    </main>
  );
}
