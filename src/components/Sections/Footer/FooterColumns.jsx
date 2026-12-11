function FooterColumns({ columns = [], onNavigate }) {
  if (!columns.length) return null;

  return (
    <div className="w-full lg:flex-1 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-8 xl:gap-12 min-[2560px]:gap-16">
      {columns.map((column, colIdx) => (
        <nav
          key={column.id || colIdx}
          aria-label={column.title}
          className="flex flex-col items-start gap-3.5 sm:gap-4 min-[2560px]:gap-6"
        >
          <h3 className="font-sans font-black uppercase tracking-wider text-white text-[clamp(0.95rem,1.15vw,1.125rem)] min-[2560px]:text-2xl min-[3840px]:text-3xl border-b-2 border-[#FFDF20] pb-1">
            {column.title}
          </h3>

          {column.links && column.links.length > 0 && (
            <ul className="flex flex-col items-start gap-2.5 sm:gap-3 min-[2560px]:gap-4">
              {column.links.map((link, linkIdx) => (
                <li key={`${link.label}-${linkIdx}`}>
                  <a
                    href={link.href || "#"}
                    onClick={(e) => onNavigate?.(link.href, e)}
                    className="group inline-flex items-center gap-1.5 font-code text-white/80 hover:text-[#FFDF20] text-[clamp(0.84rem,1vw,0.96rem)] min-[2560px]:text-lg min-[3840px]:text-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDF20]"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[#FFDF20] opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-150"
                    >
                      &gt;
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>
      ))}
    </div>
  );
}

export default FooterColumns;
