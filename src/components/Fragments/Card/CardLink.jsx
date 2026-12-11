function CardLink({ link, onClick }) {
  if (!link?.href && !onClick) return null;

  const cleanLabel = link?.label?.replace(/\s*->\s*$/, "") || "";

  return (
    <button
      type="button"
      onClick={() => onClick?.(link?.href)}
      className="group/link mt-auto inline-flex w-full items-center justify-between border-t-2 border-black pt-3.5 sm:pt-4 font-code text-sm sm:text-base min-[2560px]:text-lg font-bold text-black transition-colors hover:text-neutral-600 cursor-pointer"
    >
      <span>{cleanLabel}</span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-200 group-hover/link:translate-x-1"
        aria-hidden="true"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </button>
  );
}

export default CardLink;
