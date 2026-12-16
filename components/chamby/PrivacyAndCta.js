import config from "@/config";
import WaitlistForm from "@/components/chamby/WaitlistForm";

export default function PrivacyAndCta({ t, waitlist, lang }) {
  return (
    <>
      {/* Privacy + 3-step install */}
      <section className="bg-[#f5f5f5] py-24 sm:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1040px]">
          <div className="rounded-[28px] sm:rounded-[36px] border border-[#070709]/10 bg-white p-8 sm:p-14 shadow-feature-card text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[22px] border border-[#070709]/10 bg-[#f5f5f5] shadow-blue-micro">
              <img
                src="/art/chamby-mascot.png"
                alt="Chamby"
                className="h-16 w-16 object-contain"
              />
            </div>

            <h2 className="mx-auto max-w-[640px] text-[34px] sm:text-[48px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#070709]">
              {t.h2a}
              <br />
              {t.h2b}
            </h2>

            <p className="mx-auto mt-4 max-w-[500px] text-[16px] sm:text-[18px] leading-[1.49] tracking-[-0.01em] text-[#60606c]">
              {t.paragraph}
            </p>

            {/* Privacy pills */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {t.pills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-2 rounded-[100px] border border-[#070709]/12 bg-[#f5f5f5] px-3.5 py-1.5 text-[12px] font-medium text-[#070709]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2597d0]" />
                  {pill}
                </span>
              ))}
            </div>

            <p className="mx-auto mt-5 max-w-[560px] text-[13px] leading-[1.5] text-[#60606c]">
              {t.judgeNote}
            </p>

            {/* Lista de espera */}
            <div id="waitlist" className="mt-9 scroll-mt-24">
              <WaitlistForm t={waitlist} lang={lang} tone="light" />
            </div>

            {/* 3-step install grid */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left border-t border-[#070709]/10 pt-10">
              {t.steps.map((step) => (
                <div
                  key={step.num}
                  className="rounded-[16px] border border-[#070709]/10 bg-[#f5f5f5]/60 p-5"
                >
                  <span className="font-mono text-[12px] font-semibold text-[#2597d0]">
                    {step.num}
                  </span>
                  <h3 className="mt-2 text-[16px] font-semibold tracking-[-0.02em] text-[#070709]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-[#60606c]">
                    {step.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Monochrome Footer */}
      <footer className="bg-white border-t border-[#070709]/10 py-10 px-5 sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#60606c]">
          <div className="flex items-center gap-2.5">
            <img
              src="/art/chamby-mascot.png"
              alt="Chamby"
              className="h-5 w-5 object-contain"
            />
            <span className="font-semibold text-[#070709]">Chamby</span>
            <span>·</span>
            <span>{t.madeIn}</span>
          </div>

          <div className="flex items-center gap-5 font-mono text-[12px]">
            <a
              href={config.githubWebUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#070709] transition-colors"
            >
              {t.webRepo}
            </a>
            <span>{config.minMacOS}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
