function FooterBottom({ bottomBar, onNavigate }) {
  if (!bottomBar) return null;

  return (
    <div className="mt-6 sm:mt-8 min-[2560px]:mt-10 pt-6 sm:pt-7 min-[2560px]:pt-9 border-t-2 border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-code text-white/70 text-[clamp(0.78rem,0.92vw,0.9rem)] min-[2560px]:text-base min-[3840px]:text-lg">
      {bottomBar.copyright && <p>{bottomBar.copyright}</p>}

      {bottomBar.legalLinks && bottomBar.legalLinks.length > 0 && (
        <div className="flex flex-wrap items-center gap-5 sm:gap-6 min-[2560px]:gap-8">
          {bottomBar.legalLinks.map((legal, idx) => (
            <a
              key={`${legal.label}-${idx}`}
              href={legal.href || "#"}
              onClick={(e) => onNavigate?.(legal.href, e)}
              className="hover:text-[#FFDF20] underline decoration-white/30 underline-offset-4 hover:decoration-[#FFDF20] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDF20]"
            >
              {legal.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default FooterBottom;
