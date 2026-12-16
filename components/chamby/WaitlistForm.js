"use client";

import { useState } from "react";

// Formulario de lista de espera: guarda el correo en /api/lead.
// `tone` cambia los colores: "sky" sobre el cielo del hero, "light" sobre fondo blanco.
export default function WaitlistForm({ t, lang, tone = "light" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, lang }),
      });
      setStatus(response.ok ? "done" : "error");
      if (response.ok) setEmail("");
    } catch {
      setStatus("error");
    }
  };

  const isSky = tone === "sky";

  if (status === "done") {
    return (
      <p
        role="status"
        className={`inline-flex items-center gap-2 rounded-[100px] px-6 py-3.5 text-[15px] font-medium ${
          isSky ? "bg-white/92 text-[#070709]" : "bg-[#d7e6f5] text-[#070709]"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
        {t.success}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-[460px]">
      <div
        className={`flex flex-col sm:flex-row items-stretch gap-2 rounded-[22px] sm:rounded-[100px] p-1.5 ${
          isSky
            ? "border border-white/60 bg-white/92 backdrop-blur-md"
            : "border border-[#070709]/15 bg-white"
        }`}
      >
        <label htmlFor={`waitlist-email-${tone}`} className="sr-only">
          {t.label}
        </label>
        <input
          id={`waitlist-email-${tone}`}
          required
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t.placeholder}
          className="min-w-0 flex-1 rounded-[100px] bg-transparent px-4 py-2.5 text-[15px] text-[#070709] placeholder:text-[#8b8b8b] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded-[100px] bg-[#070709] px-6 py-2.5 text-[15px] font-medium tracking-[-0.01em] text-white shadow-pill-cta hover:bg-[#151515] transition-colors disabled:opacity-60 cursor-pointer"
        >
          {status === "sending" ? t.sending : t.button}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className={`mt-2 text-[13px] ${isSky ? "text-white" : "text-[#b3261e]"}`}>
          {t.error}
        </p>
      )}
    </form>
  );
}
