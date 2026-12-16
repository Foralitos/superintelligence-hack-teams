function CardPreview({ card }) {
  if (card.key === "leader") {
    return (
      <div className="mt-6 rounded-[14px] border border-[#070709]/10 bg-[#f5f5f5]/70 p-3.5 space-y-2">
        <p className="font-mono text-[12px] text-[#2597d0]">{card.previewA}</p>
        <p className="text-[13px] font-medium text-[#070709]">{card.previewB}</p>
        <div className="flex items-center gap-2 text-[11px] text-[#60606c]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
          <span>{card.previewC}</span>
        </div>
      </div>
    );
  }
  if (card.key === "risk") {
    return (
      <div className="mt-6 rounded-[14px] border border-[#070709]/10 bg-[#f5f5f5]/70 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[12px]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[#070709] font-medium">
            <span className="text-[#2597d0]">▲</span> {card.previewA}
          </span>
          <span className="font-mono text-[11px] text-[#60606c]">{card.previewB}</span>
        </div>
        <p className="text-[13px] font-medium text-[#070709]">{card.previewC}</p>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#070709]/10">
          <div className="h-full w-1/3 rounded-full bg-[#2597d0]" />
        </div>
      </div>
    );
  }
  return (
    <div className="mt-6 rounded-[14px] border border-[#070709]/10 bg-[#f5f5f5]/70 p-3.5 font-mono text-[11.5px] leading-[1.55] text-[#60606c]">
      <div>
        <span className="font-semibold text-[#070709]">{card.todayLabel}</span> {card.today}
      </div>
      <div>
        <span className="font-semibold text-[#070709]">{card.nextLabel}</span> {card.next}
      </div>
      <div>
        <span className="font-semibold text-[#2597d0]">{card.blockersLabel}</span> {card.blockers}
      </div>
    </div>
  );
}

export default function TeamFeatures({ t }) {
  return (
    <section id="equipo" className="bg-white py-24 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-[740px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-[100px] border border-[#070709]/15 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#070709]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-[34px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#070709]">
            {t.h2a}{" "}
            <span className="text-[#60606c]">{t.h2b}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] sm:text-[18px] leading-[1.49] tracking-[-0.01em] text-[#60606c]">
            {t.paragraph}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.cards.map((card) => (
            <article
              key={card.key}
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

                <CardPreview card={card} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
