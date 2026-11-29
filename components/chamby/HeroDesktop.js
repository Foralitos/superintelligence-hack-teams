"use client";

import { useEffect, useState } from "react";
import config from "@/config";

const BOARD_TOOLS = ["Linear", "Jira", "Notion", "Asana", "ClickUp", "Trello"];

const AUTO_FLOW_STEPS = [
  {
    num: "01",
    title: "Escucha tu compu",
    desc: "Detecta en local tus apps, archivos, commits y contexto en pantalla.",
  },
  {
    num: "02",
    title: "Sabe qué hiciste",
    desc: "Empata automáticamente tu trabajo real con las tareas de tu sprint.",
  },
  {
    num: "03",
    title: "Tacha las tareas por ti",
    desc: "Marca casillas, sube la evidencia y mantiene al equipo al día.",
  },
];

const MODES = [
  { id: "watching", label: "01 · Escuchando", shortcut: "Auto" },
  { id: "confirm", label: "02 · ¿Lo tacho?", shortcut: "Evidencia" },
  { id: "voice", label: "03 · Voz ⌃⌥", shortcut: "ElevenLabs" },
  { id: "standup", label: "04 · Standup 18:00", shortcut: "Tablero" },
];

export default function HeroDesktop() {
  const [toolIdx, setToolIdx] = useState(0);
  const [mode, setMode] = useState("confirm");
  const [cham1Checked, setCham1Checked] = useState(false);
  const [cham1Status, setCham1Status] = useState("In Progress");
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setToolIdx((prev) => (prev + 1) % BOARD_TOOLS.length);
    }, 2100);
    return () => clearInterval(interval);
  }, []);

  const prevToolIdx = (toolIdx - 1 + BOARD_TOOLS.length) % BOARD_TOOLS.length;
  const activeBoard = BOARD_TOOLS[toolIdx];

  const handleConfirmCheck = () => {
    setCham1Checked(true);
    setCham1Status("In Review");
    setCelebrating(true);
    setTimeout(() => setCelebrating(false), 2400);
  };

  const handleReset = () => {
    setCham1Checked(false);
    setCham1Status("In Progress");
    setCelebrating(false);
  };

  const handleSelectMode = (nextMode) => {
    setMode(nextMode);
    if (nextMode === "voice") {
      setCham1Status("In Review");
    }
  };

  return (
    <section className="relative overflow-hidden sky-hero-bg pt-14 sm:pt-20 pb-20 sm:pb-24">
      {/* Higgsfield morning sky + classic Mac clouds art */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/art/hero-sky-clouds.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-85"
        />
        {/* Soft atmospheric veil so white typography stays effortlessly crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(119,155,193,0.42) 0%, rgba(154,191,218,0.22) 48%, rgba(255,255,255,0.92) 88%, #ffffff 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Letters-style Hero Header */}
        <div className="mx-auto max-w-[880px] text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-[100px] border border-white/55 bg-white/25 backdrop-blur-md px-4 py-1.5 text-[12px] font-medium text-white shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span>Super Intelligence for Teams · Nativo para macOS 14+</span>
          </div>

          <h1 className="text-[44px] sm:text-[64px] md:text-[78px] font-semibold leading-[0.98] tracking-[-0.04em] text-white drop-shadow-[0_2px_18px_rgba(16,55,132,0.16)]">
            <span className="block">Trabaja normal.</span>
            <span className="mt-1.5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span>Chamby actualiza</span>
              <span
                className="relative inline-grid overflow-hidden rounded-[16px] sm:rounded-[20px] border border-white/35 bg-white/18 backdrop-blur-md px-3.5 sm:px-5 py-0.5 sm:py-1 align-middle text-white"
                aria-live="polite"
              >
                {BOARD_TOOLS.map((tool, i) => {
                  const isCurrent = i === toolIdx;
                  const isExiting = i === prevToolIdx;
                  return (
                    <span
                      key={tool}
                      className={`col-start-1 row-start-1 inline-block whitespace-nowrap ${
                        isCurrent
                          ? "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0 opacity-100 blur-0"
                          : isExiting
                          ? "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-[115%] opacity-0 blur-[2px]"
                          : "transition-none -translate-y-[115%] opacity-0 blur-[2px]"
                      }`}
                    >
                      {tool}
                    </span>
                  );
                })}
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-[560px] text-[16px] sm:text-[18px] font-normal leading-[1.49] tracking-[-0.01em] text-white/95 drop-shadow-[0_1px_8px_rgba(16,55,132,0.18)]">
            Chamby escucha lo que pasa en tu compu, sabe automáticamente qué hiciste y
            tacha las tareas por ti — sin que nadie persiga a nadie.
          </p>

          {/* Compact tool compatibility strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
            {BOARD_TOOLS.map((tool, idx) => (
              <button
                key={tool}
                type="button"
                onClick={() => setToolIdx(idx)}
                className={`rounded-[100px] px-3 py-1 font-mono text-[11px] transition-all cursor-pointer ${
                  idx === toolIdx
                    ? "bg-white text-[#070709] font-semibold shadow-sm"
                    : "bg-white/18 text-white/90 border border-white/25 hover:bg-white/28"
                }`}
              >
                {tool}
              </button>
            ))}
            <span className="rounded-[100px] bg-white/14 px-2.5 py-1 font-mono text-[11px] text-white/85">
              + MCP
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={config.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-[100px] bg-[#070709] px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-white shadow-pill-cta hover:bg-[#151515] transition-all"
            >
              <svg className="h-4 w-4 text-white" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
              </svg>
              <span>Descargar Chamby (.dmg)</span>
            </a>

            <a
              href={config.githubAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[100px] border border-white/60 bg-white/92 backdrop-blur-md px-6 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-[#070709] hover:bg-white transition-all"
            >
              <span>Ver en GitHub</span>
              <span className="font-mono text-[12px] text-[#60606c]">↗</span>
            </a>
          </div>

          <p className="mt-4 font-mono text-[11.5px] text-[#070709]/65 sm:text-white/90">
            Gratis · Apple Silicon (macOS 14+) · Tus API keys viven solo en tu Keychain
          </p>
        </div>

        {/* 3-Step Automatic Loop Bar: Escucha -> Sabe -> Tacha */}
        <div className="mx-auto mt-10 sm:mt-12 max-w-[980px] grid grid-cols-1 sm:grid-cols-3 gap-3">
          {AUTO_FLOW_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-[18px] border border-white/65 bg-white/88 backdrop-blur-md px-5 py-4 text-left shadow-blue-micro"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#2597d0]">
                  {step.num}
                </span>
                <span className="text-[14px] font-semibold tracking-[-0.02em] text-[#070709]">
                  {step.title}
                </span>
              </div>
              <p className="mt-1 text-[13px] leading-[1.4] text-[#60606c]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Classic Mac Desktop + Dynamic Island Frame */}
        <div className="mx-auto mt-5 sm:mt-6 max-w-[980px]">
          <div className="rounded-[24px] sm:rounded-[30px] border border-[#070709]/14 bg-white shadow-feature-card overflow-hidden">
            {/* Classic Mac Menu Bar + Notch Dynamic Island */}
            <div className="relative flex items-center justify-between border-b border-[#070709]/10 bg-white px-4 sm:px-5 h-10 select-none">
              <div className="flex items-center gap-3.5 text-[12px]">
                <span className="flex items-center gap-1.5 font-semibold text-[#070709]">
                  <img
                    src="/art/chamby-mascot.png"
                    alt="Chamby"
                    className="h-4 w-4 object-contain"
                  />
                  <span>Chamby</span>
                </span>
                <span className="hidden sm:inline text-[#60606c]">Sensores</span>
                <span className="hidden sm:inline text-[#60606c]">{activeBoard}</span>
                <span className="hidden sm:inline text-[#60606c]">Standup</span>
              </div>

              {/* Subtle notch anchor indicator */}
              <div className="hidden sm:flex items-center gap-1.5 rounded-[100px] bg-[#070709] px-3 py-1 text-[10.5px] font-mono text-white/90">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
                <span>Escuchando tu Mac</span>
              </div>

              <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#60606c]">
                <span className="rounded-[6px] border border-[#070709]/15 bg-[#f5f5f5] px-1.5 py-0.5 text-[#070709]">
                  ⌃⌥
                </span>
                <span>18:00</span>
              </div>
            </div>

            {/* Desktop Workspace Area */}
            <div
              className="relative px-4 sm:px-8 pt-5 pb-7 sm:pb-9"
              style={{
                backgroundColor: "#f7fafd",
                backgroundImage:
                  "radial-gradient(rgba(119, 155, 193, 0.24) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            >
              {/* LIVE DYNAMIC ISLAND */}
              <div className="mx-auto mb-6 flex justify-center">
                <div
                  key={`${mode}-${celebrating ? "cel" : "std"}`}
                  className="island-pop w-full max-w-[540px] rounded-[24px] bg-[#070709] px-4 sm:px-5 py-3.5 text-white shadow-pill-cta border border-white/10"
                >
                  {celebrating ? (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                          <img
                            src="/art/chamby-mascot.png"
                            alt="Chamby celebrando"
                            className="h-7 w-7 object-contain"
                          />
                        </span>
                        <div className="text-left">
                          <p className="text-[13px] font-semibold text-white">
                            Tachado en CHAM-1 y evidencia comentada
                          </p>
                          <p className="text-[11.5px] text-white/70">
                            Avance actualizado a 100% · Movido a In Review
                          </p>
                        </div>
                      </div>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2597d0]/20 text-[#2597d0]">
                        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                        </svg>
                      </span>
                    </div>
                  ) : mode === "watching" ? (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                          <img
                            src="/art/chamby-mascot.png"
                            alt="Chamby observando"
                            className="h-7 w-7 object-contain"
                          />
                        </span>
                        <div className="text-left">
                          <p className="text-[13px] font-medium text-white">
                            Foco detectado en <span className="font-mono text-[#2597d0]">CHAM-1</span>
                          </p>
                          <p className="text-[11.5px] text-white/65">
                            Figma · <span className="font-mono">Logo_Final.png</span> exportado en Escritorio · 14m
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-[100px] bg-white/10 px-2.5 py-1 font-mono text-[10.5px] text-[#2597d0]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
                        75%
                      </span>
                    </div>
                  ) : mode === "confirm" ? (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                          <img
                            src="/art/chamby-mascot.png"
                            alt="Chamby pregunta"
                            className="h-7 w-7 object-contain"
                          />
                        </span>
                        <div className="text-left">
                          <p className="text-[13px] font-semibold text-white">
                            ¿Tacho &ldquo;Exportar versión final en PNG&rdquo;?
                          </p>
                          <p className="text-[11.5px] text-white/65">
                            Evidencia: <span className="font-mono text-white/85">Logo_Final.png</span> · CHAM-1
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 pl-12 sm:pl-0">
                        {cham1Checked ? (
                          <button
                            type="button"
                            onClick={handleReset}
                            className="rounded-[100px] border border-white/25 px-3 py-1.5 text-[12px] font-medium text-white/85 hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            Reiniciar demo
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={handleConfirmCheck}
                              className="inline-flex items-center gap-1.5 rounded-[100px] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#070709] hover:bg-[#d7e6f5] transition-colors cursor-pointer"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
                              Sí, tachar
                            </button>
                            <button
                              type="button"
                              onClick={() => setMode("watching")}
                              className="rounded-[100px] border border-white/20 px-3 py-1.5 text-[12px] font-medium text-white/80 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                              No
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ) : mode === "voice" ? (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                          <img
                            src="/art/chamby-mascot.png"
                            alt="Chamby escuchando"
                            className="h-7 w-7 object-contain"
                          />
                        </span>
                        <div className="text-left">
                          <p className="text-[13px] font-medium text-white">
                            &ldquo;Pon en revisión lo del logo&rdquo;
                          </p>
                          <p className="text-[11.5px] text-white/65">
                            ElevenLabs Scribe → CHAM-1 movido a In Review
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 h-7 shrink-0" aria-hidden="true">
                        {[0.4, 0.85, 0.55, 1, 0.7, 0.95, 0.5, 0.8, 0.45].map((h, i) => (
                          <span
                            key={i}
                            className="wave-bar w-[3px] rounded-full bg-[#2597d0]"
                            style={{
                              height: `${Math.round(h * 22)}px`,
                              animationDelay: `${i * 0.09}s`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                          <img
                            src="/art/chamby-mascot.png"
                            alt="Chamby standup"
                            className="h-7 w-7 object-contain"
                          />
                        </span>
                        <div className="text-left">
                          <p className="text-[13px] font-semibold text-white">
                            Standup de las 18:00 publicado en Linear
                          </p>
                          <p className="text-[11.5px] text-white/65">
                            Hoy · Sigue · Bloqueos comentado y copiado al portapapeles
                          </p>
                        </div>
                      </div>
                      <span className="rounded-[100px] bg-white/10 px-2.5 py-1 font-mono text-[10.5px] text-[#2597d0]">
                        Listo
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive Mode Pills */}
              <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
                {MODES.map((m) => {
                  const active = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleSelectMode(m.id)}
                      className={`inline-flex items-center gap-2 rounded-[100px] px-3.5 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-[#070709] text-white shadow-pill-cta"
                          : "bg-white text-[#60606c] border border-[#070709]/12 hover:border-[#070709]/35 hover:text-[#070709]"
                      }`}
                    >
                      <span>{m.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          active ? "text-[#2597d0]" : "text-[#8b8b8b]"
                        }`}
                      >
                        {m.shortcut}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Two Classic Mac Desktop Windows */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {/* Left Classic Window: Local Signals */}
                <div className="rounded-[16px] border border-[#070709]/14 bg-white overflow-hidden shadow-blue-micro">
                  <div className="flex items-center gap-2.5 border-b border-[#070709]/10 bg-[#f5f5f5]/80 px-3.5 py-2">
                    <span className="h-2.5 w-2.5 rounded-[2px] border border-[#070709]/40 bg-white" />
                    <div className="h-2.5 flex-1 mac-stripes opacity-45" />
                    <span className="font-mono text-[10.5px] text-[#070709]">
                      Sensores locales (en memoria)
                    </span>
                    <div className="h-2.5 flex-1 mac-stripes opacity-45" />
                  </div>

                  <div className="p-4 sm:p-5 space-y-2.5 text-left">
                    <div className="flex items-center justify-between rounded-[12px] border border-[#070709]/10 bg-[#f5f5f5]/60 px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#2597d0]" />
                        <div>
                          <p className="text-[13px] font-medium text-[#070709]">
                            Archivo exportado · <span className="font-mono text-[12px]">Logo_Final.png</span>
                          </p>
                          <p className="text-[11px] text-[#60606c]">FSEvents en ~/Desktop · empate 0.91</p>
                        </div>
                      </div>
                      <span className="font-mono text-[10.5px] text-[#2597d0]">CHAM-1</span>
                    </div>

                    <div className="flex items-center justify-between rounded-[12px] border border-[#070709]/10 bg-white px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#2597d0]" />
                        <div>
                          <p className="text-[13px] font-medium text-[#070709]">
                            Git commit · <span className="font-mono text-[12px]">feat: sensores locales</span>
                          </p>
                          <p className="text-[11px] text-[#60606c]">.git/logs sin hooks · ~/apps/chamby</p>
                        </div>
                      </div>
                      <span className="font-mono text-[10.5px] text-[#60606c]">CHAM-4</span>
                    </div>

                    <div className="flex items-center justify-between rounded-[12px] border border-[#070709]/10 bg-white px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#8b8b8b]" />
                        <div>
                          <p className="text-[13px] font-medium text-[#070709]">
                            Ventana activa · Figma + Vision OCR
                          </p>
                          <p className="text-[11px] text-[#60606c]">On-device · excluye gestores de contraseñas</p>
                        </div>
                      </div>
                      <span className="font-mono text-[10.5px] text-[#8b8b8b]">14m</span>
                    </div>
                  </div>
                </div>

                {/* Right Classic Window: Active Board Sprint */}
                <div className="rounded-[16px] border border-[#070709]/14 bg-white overflow-hidden shadow-blue-micro">
                  <div className="flex items-center gap-2.5 border-b border-[#070709]/10 bg-[#f5f5f5]/80 px-3.5 py-2">
                    <span className="h-2.5 w-2.5 rounded-[2px] border border-[#070709]/40 bg-white" />
                    <div className="h-2.5 flex-1 mac-stripes opacity-45" />
                    <span className="font-mono text-[10.5px] text-[#070709]">
                      {activeBoard} · Cycle 1 (CHAM)
                    </span>
                    <div className="h-2.5 flex-1 mac-stripes opacity-45" />
                  </div>

                  <div className="p-4 sm:p-5 space-y-2.5 text-left">
                    {/* Interactive CHAM-1 */}
                    <div
                      className={`rounded-[12px] border p-3 transition-all ${
                        cham1Checked
                          ? "border-[#2597d0]/40 bg-[#d7e6f5]/35"
                          : "border-[#070709]/12 bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#2597d0]">
                            CHAM-1
                          </span>
                          <span className="text-[13px] font-semibold text-[#070709]">
                            Identidad y logo
                          </span>
                        </div>
                        <span className="rounded-[100px] border border-[#070709]/12 bg-white px-2 py-0.5 font-mono text-[10px] text-[#070709]">
                          {cham1Status} · {cham1Checked ? "100%" : "75%"}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-2 text-[12px]">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-[4px] border transition-colors ${
                            cham1Checked
                              ? "border-[#2597d0] bg-[#2597d0] text-white"
                              : "border-[#070709]/25 bg-white"
                          }`}
                        >
                          {cham1Checked && (
                            <svg className="h-2.5 w-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M2.5 6.5 5 9l4.5-5.5" />
                            </svg>
                          )}
                        </span>
                        <span
                          className={
                            cham1Checked
                              ? "line-through text-[#60606c]"
                              : "text-[#070709]"
                          }
                        >
                          Exportar versión final en PNG
                        </span>
                      </div>
                    </div>

                    {/* CHAM-3 */}
                    <div className="flex items-center justify-between rounded-[12px] border border-[#070709]/10 bg-white px-3.5 py-2.5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-[#60606c]">CHAM-3</span>
                          <span className="text-[13px] font-medium text-[#070709]">
                            Cotización para el cliente
                          </span>
                        </div>
                        <p className="text-[11px] text-[#60606c]">Vence mañana · 25%</p>
                      </div>
                      <span className="font-mono text-[11px] text-[#2597d0]">▲ Riesgo</span>
                    </div>

                    {/* CHAM-4 */}
                    <div className="flex items-center justify-between rounded-[12px] border border-[#070709]/10 bg-white px-3.5 py-2.5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-[#60606c]">CHAM-4</span>
                          <span className="text-[13px] font-medium text-[#070709]">
                            Sensores de actividad local
                          </span>
                        </div>
                        <p className="text-[11px] text-[#60606c]">Auto-movido a In Progress</p>
                      </div>
                      <span className="font-mono text-[10.5px] text-[#60606c]">60%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
