"use client";

import { useState } from "react";

const SENSORS = [
  {
    id: "archivos",
    name: "Archivos",
    detail: "FSEvents en Escritorio, Descargas y Documentos",
    sample: "Logo_Final.png → empatado con CHAM-1 (0.91)",
  },
  {
    id: "git",
    name: "Git",
    detail: "Detecta commits y push sin instalar hooks",
    sample: "commit a5bc5f3 → evidencia en CHAM-4",
  },
  {
    id: "ventana",
    name: "Ventana",
    detail: "App activa estable 3s + tiempo por tarea",
    sample: "Figma · 14m → paso automático a In Progress",
  },
  {
    id: "ocr",
    name: "OCR local",
    detail: "Vision on-device (excluye gestores de contraseñas)",
    sample: "Texto en pantalla refuerza contexto sin salir de tu Mac",
  },
];

const VOICE_EXAMPLES = [
  {
    quote: "«Pon en revisión lo del logo»",
    action: "Movió CHAM-1 a In Review en Linear · 2.4s",
  },
  {
    quote: "«¿Cómo va el equipo?»",
    action: "Fora 75% · Pedro 2/3 listas · CHAM-3 en riesgo",
  },
  {
    quote: "«Planea el lanzamiento para mañana»",
    action: "Creó 4 issues con checklist y responsables en Cycle 1",
  },
];

const WAVE_HEIGHTS = [
  10, 18, 26, 16, 30, 22, 12, 28, 34, 18, 14, 26, 32, 20, 15, 29, 24, 14, 22, 30,
  16, 12, 24, 20, 14, 18, 10,
];

export default function FeatureCards() {
  const [activeSensor, setActiveSensor] = useState(SENSORS[0]);
  const [voiceIdx, setVoiceIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const currentVoice = VOICE_EXAMPLES[voiceIdx];

  return (
    <section id="sensores" className="bg-[#f5f5f5] py-24 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-[740px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-[100px] border border-[#070709]/15 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#070709]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
            <span>Hecho para todo el equipo, no solo para código</span>
          </div>
          <h2 className="text-[34px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#070709]">
            Ahorra <span className="text-[#2597d0]">5</span> horas a la semana en seguimiento.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* CARD 1: Local Sensors -> Linear */}
          <article className="flex flex-col justify-between rounded-[24px] bg-white p-8 sm:p-11 border border-[#070709]/8 shadow-feature-card">
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-[100px] border border-[#070709] bg-white px-3.5 py-1 text-[12px] font-medium text-[#070709]">
                  <svg className="h-3.5 w-3.5 text-[#2597d0]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 4.5A1.5 1.5 0 0 1 4 3h2.4l1.2 1.5H12A1.5 1.5 0 0 1 13.5 6v5.5A1.5 1.5 0 0 1 12 13H4a1.5 1.5 0 0 1-1.5-1.5v-7Z" />
                  </svg>
                  Sensores locales
                </span>

                <img
                  src="/art/icon-mac-folder.png"
                  alt="Carpeta clásica de Mac"
                  className="h-14 w-14 sm:h-16 sm:w-16 object-contain float-slow"
                />
              </div>

              <h3 className="mt-5 text-[28px] sm:text-[32px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#070709]">
                Escucha tu compu, sabe qué hiciste y tacha tus tareas por ti.
              </h3>
              <p className="mt-3.5 text-[16px] leading-[1.49] tracking-[-0.01em] text-[#60606c]">
                Empata en local tu trabajo real con Linear, Jira, Notion o el tablero que
                use tu equipo vía MCP. Cuando detecta evidencia real, Super Intelligence
                propone la casilla y la tacha por ti.
              </p>
            </div>

            {/* Letters Upload-Drop-Zone-inspired interactive sensor detector */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap gap-2">
                {SENSORS.map((sensor) => {
                  const isActive = activeSensor.id === sensor.id;
                  return (
                    <button
                      key={sensor.id}
                      type="button"
                      onClick={() => setActiveSensor(sensor)}
                      className={`rounded-[100px] px-3.5 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#070709] text-white"
                          : "bg-[#f5f5f5] text-[#60606c] hover:text-[#070709]"
                      }`}
                    >
                      {sensor.name}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[14px] border border-dashed border-[#bebecc] hover:border-[#8b8b8b] transition-colors bg-[#ffffff] p-5">
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="inline-flex items-center gap-2 font-medium text-[#070709]">
                    <span className="h-2 w-2 rounded-full bg-[#2597d0]" />
                    {activeSensor.detail}
                  </span>
                  <span className="font-mono text-[11px] text-[#8b8b8b]">local</span>
                </div>
                <div className="mt-3 rounded-[10px] bg-[#f5f5f5] px-3.5 py-2.5 font-mono text-[12px] text-[#070709]">
                  {activeSensor.sample}
                </div>
              </div>
            </div>
          </article>

          {/* CARD 2: Voice with ⌃⌥ + ElevenLabs */}
          <article
            id="voz"
            className="flex flex-col justify-between rounded-[24px] bg-white p-8 sm:p-11 border border-[#070709]/8 shadow-feature-card"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-[100px] border border-[#070709] bg-white px-3.5 py-1 text-[12px] font-medium text-[#070709]">
                  <svg className="h-3.5 w-3.5 text-[#2597d0]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5.5" y="2" width="5" height="8" rx="2.5" />
                    <path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2.25" />
                  </svg>
                  Voz · ElevenLabs
                </span>

                <img
                  src="/art/icon-mac-voice.png"
                  alt="Micrófono clásico de Mac"
                  className="h-14 w-14 sm:h-16 sm:w-16 object-contain float-slow"
                />
              </div>

              <h3 className="mt-5 text-[28px] sm:text-[32px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#070709]">
                Mantén ⌃⌥ y háblale. Solo contesta si le hablas.
              </h3>
              <p className="mt-3.5 text-[16px] leading-[1.49] tracking-[-0.01em] text-[#60606c]">
                Toca <span className="font-mono text-[#070709]">⌃⌥</span> para ver tu sprint;
                mantenlo para dar órdenes por voz con ElevenLabs Scribe y Flash. Las
                preguntas de evidencia siempre salen en silencio.
              </p>
            </div>

            {/* Letters Waveform Audio Player + Classic Mac Keycaps */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <kbd className="keycap-mac inline-flex h-9 min-w-[42px] items-center justify-center rounded-[10px] border border-[#070709] bg-white px-2.5 font-mono text-[13px] font-semibold text-[#070709]">
                    ⌃
                  </kbd>
                  <span className="font-mono text-[12px] text-[#8b8b8b]">+</span>
                  <kbd className="keycap-mac inline-flex h-9 min-w-[42px] items-center justify-center rounded-[10px] border border-[#070709] bg-white px-2.5 font-mono text-[13px] font-semibold text-[#070709]">
                    ⌥
                  </kbd>
                  <span className="ml-1 text-[12px] text-[#60606c]">Mantener para hablar</span>
                </div>

                <button
                  type="button"
                  onClick={() => setVoiceIdx((prev) => (prev + 1) % VOICE_EXAMPLES.length)}
                  className="rounded-[100px] border border-[#070709]/15 px-3 py-1 text-[11.5px] font-medium text-[#070709] hover:border-[#070709]/40 transition-colors cursor-pointer"
                >
                  Otro ejemplo ↻
                </button>
              </div>

              {/* Waveform Card */}
              <div className="rounded-[14px] border border-[#070709]/10 bg-white p-4 shadow-blue-micro">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pausar onda" : "Reproducir onda"}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2597d0]/12 text-[#2597d0] hover:bg-[#2597d0]/20 transition-colors cursor-pointer"
                  >
                    {playing ? (
                      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
                        <rect x="4" y="3" width="2.8" height="10" rx="1" />
                        <rect x="9.2" y="3" width="2.8" height="10" rx="1" />
                      </svg>
                    ) : (
                      <svg className="h-4 w-4 ml-0.5" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M4.5 3.2 12.8 8l-8.3 4.8V3.2Z" />
                      </svg>
                    )}
                  </button>

                  <div className="flex flex-1 items-center justify-between gap-[3px] h-9">
                    {WAVE_HEIGHTS.map((h, idx) => (
                      <span
                        key={idx}
                        className={`w-[3px] rounded-full bg-[#2597d0] ${
                          playing ? "wave-bar" : "opacity-55"
                        }`}
                        style={{
                          height: `${h}px`,
                          animationDelay: `${(idx % 9) * 0.1}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-t border-[#070709]/8 pt-3">
                  <p className="text-[13.5px] font-semibold text-[#070709]">
                    {currentVoice.quote}
                  </p>
                  <span className="font-mono text-[11px] text-[#2597d0]">
                    {currentVoice.action}
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
