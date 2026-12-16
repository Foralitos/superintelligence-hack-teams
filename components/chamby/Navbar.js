import config from "@/config";

export default function Navbar({ t }) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/92 backdrop-blur-md border-b border-[#070709]/10">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#070709]/12 bg-[#f5f5f5] overflow-hidden transition-transform duration-200 group-hover:-rotate-3">
            <img
              src="/art/chamby-mascot.png"
              alt="Chamby"
              className="h-7 w-7 object-contain"
            />
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.03em] text-[#070709]">
            Chamby
          </span>
          <span className="hidden sm:inline-flex items-center rounded-[100px] border border-[#070709]/12 bg-[#f5f5f5] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#60606c]">
            {config.minMacOS}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[14px] font-medium tracking-[-0.01em] text-[#60606c]">
          <a href="#antes-despues" className="hover:text-[#070709] transition-colors">
            {t.how}
          </a>
          <a href="#sensores" className="hover:text-[#070709] transition-colors">
            {t.sensors}
          </a>
          <a href="#voz" className="hover:text-[#070709] transition-colors">
            {t.voice}
          </a>
          <a href="#equipo" className="hover:text-[#070709] transition-colors">
            {t.team}
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={t.switchHref}
            className="hidden sm:inline-flex items-center justify-center px-2 py-2 font-mono text-[12px] text-[#60606c] hover:text-[#070709] transition-colors"
          >
            {t.switchLabel}
          </a>
          <a
            href="#waitlist"
            className="inline-flex items-center justify-center rounded-[100px] bg-[#070709] px-5 py-2.5 text-[14px] font-medium tracking-[-0.01em] text-white shadow-pill-cta hover:bg-[#151515] transition-colors"
          >
            {t.join}
          </a>
        </div>
      </div>
    </header>
  );
}
