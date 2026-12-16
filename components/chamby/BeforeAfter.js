export default function BeforeAfter({ t }) {
  return (
    <section id="antes-despues" className="bg-white py-24 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto max-w-[760px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-[100px] border border-[#070709]/15 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#070709]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-[34px] sm:text-[44px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#070709]">
            {t.h2a}{" "}
            <span className="text-[#60606c]">{t.h2b}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[580px] text-[16px] sm:text-[18px] leading-[1.49] tracking-[-0.01em] text-[#60606c]">
            {t.paragraph}
          </p>
        </div>

        {/* Letters-inspired stacked Before / After document cards with classic Mac header bar */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-stretch max-w-[960px] mx-auto">
          {/* BEFORE CARD */}
          <div className="relative rounded-[20px] border border-[#070709]/12 bg-[#f5f5f5] p-6 sm:p-8 shadow-feature-card lg:-rotate-[1.25deg] transition-transform duration-300 hover:rotate-0">
            <div className="mb-6 flex items-center justify-between border-b border-[#070709]/10 pb-3.5">
              <div className="inline-flex items-center gap-2 rounded-[100px] border border-[#070709]/15 bg-white px-3 py-1 text-[12px] font-medium text-[#60606c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8b8b8b]" />
                <span>{t.beforeTag}</span>
              </div>
              <span className="font-mono text-[11px] text-[#8b8b8b]">{t.beforeFile}</span>
            </div>

            <div className="space-y-4 font-[family-name:var(--font-handwritten)] text-[22px] sm:text-[25px] leading-[1.2] text-[#151515]/85">
              {t.quotes.map((quote) => (
                <p key={quote} className="rounded-[12px] bg-white/80 px-4 py-3 border border-[#070709]/8">
                  {quote}
                </p>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between text-[12px] font-mono text-[#8b8b8b]">
              <span>{t.lost}</span>
              <span>{t.stale}</span>
            </div>
          </div>

          {/* AFTER CARD */}
          <div className="relative rounded-[20px] border border-[#070709]/15 bg-white p-6 sm:p-8 shadow-feature-card lg:rotate-[1.25deg] transition-transform duration-300 hover:rotate-0">
            <div className="mb-6 flex items-center justify-between border-b border-[#070709]/10 pb-3.5">
              <div className="inline-flex items-center gap-2 rounded-[100px] border border-[#070709] bg-white px-3 py-1 text-[12px] font-medium text-[#070709]">
                <svg
                  className="h-3.5 w-3.5 text-[#2597d0]"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.25 8.5 6.5 11.75 12.75 4.5" />
                </svg>
                <span>{t.afterTag}</span>
              </div>
              <span className="font-mono text-[11px] text-[#2597d0]">Linear · Sprint 1</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3 rounded-[14px] border border-[#070709]/10 bg-[#ffffff] p-3.5 shadow-blue-micro">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d7e6f5] text-[#2597d0]">
                    <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                    </svg>
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#2597d0]">CHAM-1</span>
                      <span className="text-[14px] font-semibold text-[#070709]">{t.row1Title}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#60606c]">
                      {t.row1SubA} <span className="font-mono text-[#070709]">Logo_Final.png</span> {t.row1SubB}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-[100px] bg-[#f5f5f5] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#070709]">
                  100%
                </span>
              </div>

              <div className="flex items-start justify-between gap-3 rounded-[14px] border border-[#070709]/10 bg-[#ffffff] p-3.5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f5f5f5] text-[#070709] font-mono text-[11px] font-semibold">
                    !
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#60606c]">CHAM-3</span>
                      <span className="text-[14px] font-semibold text-[#070709]">{t.row2Title}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#60606c]">
                      {t.row2Sub}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-[100px] border border-[#070709]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#60606c]">
                  {t.atRisk}
                </span>
              </div>

              <div className="flex items-start justify-between gap-3 rounded-[14px] border border-[#070709]/10 bg-[#f5f5f5]/70 p-3.5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d7e6f5] text-[#2597d0]">
                    <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 4.5h10M3 8h7M3 11.5h9" />
                    </svg>
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#2597d0]">18:00</span>
                      <span className="text-[14px] font-semibold text-[#070709]">{t.row3Title}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#60606c]">
                      {t.row3Sub}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-[12px] font-mono text-[#60606c]">
              <span>{t.noMeetings}</span>
              <span className="text-[#2597d0] font-medium">{t.upToDate}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
