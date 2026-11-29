const teamCards = [
  {
    tag: "Planeador por voz",
    windowTitle: "plan_lanzamiento.cmd",
    title: "Dicta un objetivo. Sale un sprint.",
    description:
      "Dile «planea el lanzamiento para mañana». Super Intelligence arma 3 a 5 tareas con checklist verificable, fechas y responsables reales del equipo, y las crea en el Cycle activo de Linear.",
    preview: (
      <div className="mt-6 rounded-[14px] border border-[#070709]/10 bg-[#f5f5f5]/70 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-mono text-[#2597d0]">CHAM-6</span>
          <span className="rounded-[100px] bg-white px-2 py-0.5 text-[11px] text-[#60606c] border border-[#070709]/10">
            Pedro · Mañana
          </span>
        </div>
        <p className="text-[13px] font-medium text-[#070709]">Preparar landing y release DMG</p>
        <div className="flex items-center gap-2 text-[11px] text-[#60606c]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
          <span>3 pasos verificables listos en Linear</span>
        </div>
      </div>
    ),
  },
  {
    tag: "Alerta de atraso",
    windowTitle: "riesgo_sprint.sys",
    title: "Avisa antes de que truene la fecha.",
    description:
      "Detecta en local tareas que vencen hoy o mañana con menos de 50%, pendientes sin empezar o atoradas sin cambios. La isla te avisa en silencio y marca con señal la lista.",
    preview: (
      <div className="mt-6 rounded-[14px] border border-[#070709]/10 bg-[#f5f5f5]/70 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[12px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[#070709] font-medium">
            <span className="text-[#2597d0]">▲</span> En riesgo
          </span>
          <span className="font-mono text-[11px] text-[#60606c]">hace 1h sin cambios</span>
        </div>
        <p className="text-[13px] font-medium text-[#070709]">CHAM-3 · Cotización para el cliente</p>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#070709]/10">
          <div className="h-full w-1/3 rounded-full bg-[#2597d0]" />
        </div>
      </div>
    ),
  },
  {
    tag: "Standup 18:00",
    windowTitle: "standup_diario.md",
    title: "Tu resumen del día se escribe solo.",
    description:
      "A las 18:00 — o cuando le dices «manda mi standup» — toma tus evidencias y tiempos reales, redacta Hoy · Sigue · Bloqueos, comenta cada tarea en Linear y lo deja en tu portapapeles.",
    preview: (
      <div className="mt-6 rounded-[14px] border border-[#070709]/10 bg-[#f5f5f5]/70 p-3.5 font-mono text-[11.5px] leading-[1.55] text-[#60606c]">
        <div>
          <span className="font-semibold text-[#070709]">Hoy:</span> PNG final + commit sensores
        </div>
        <div>
          <span className="font-semibold text-[#070709]">Sigue:</span> Revisar CHAM-3 con cliente
        </div>
        <div>
          <span className="font-semibold text-[#2597d0]">Bloqueos:</span> Ninguno
        </div>
      </div>
    ),
  },
];

export default function TeamFeatures() {
  return (
    <section id="equipo" className="bg-white py-24 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-[740px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-[100px] border border-[#070709]/15 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#070709]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
            <span>Modo líder y ritmo del sprint</span>
          </div>
          <h2 className="text-[34px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#070709]">
            Planea, alerta y reporta.{" "}
            <span className="text-[#60606c]">Sin juntas de seguimiento.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] sm:text-[18px] leading-[1.49] tracking-[-0.01em] text-[#60606c]">
            Pregúntale «¿cómo va el equipo?» y Chamby revisa todo tu sprint activo en
            Linear, Jira, Notion y más — con datos reales por persona.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamCards.map((card) => (
            <article
              key={card.tag}
              className="flex flex-col justify-between rounded-[22px] border border-[#070709]/12 bg-white overflow-hidden shadow-feature-card transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* Classic Mac subtle window bar */}
              <div className="flex items-center gap-2.5 border-b border-[#070709]/10 bg-[#f5f5f5]/60 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-[2px] border border-[#070709]/35 bg-white" />
                <div className="h-2.5 flex-1 mac-stripes opacity-45" />
                <span className="font-mono text-[10.5px] text-[#60606c]">{card.windowTitle}</span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-[100px] border border-[#070709]/20 bg-white px-3 py-1 text-[12px] font-medium text-[#070709]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
                    {card.tag}
                  </span>
                  <h3 className="mt-5 text-[24px] font-semibold leading-[1.18] tracking-[-0.03em] text-[#070709]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.52] tracking-[-0.01em] text-[#60606c]">
                    {card.description}
                  </p>
                </div>

                {card.preview}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
