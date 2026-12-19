function Statistics({ items }) {
  if (!items || items.length === 0) {
    return null;
  }

  const getCellBorders = (index) => {
    if (index === 0) return "";
    if (index === 1) return "border-l-2 border-black";
    if (index === 2)
      return "border-t-2 md:border-t-0 md:border-l-2 border-black";
    return "border-t-2 border-l-2 md:border-t-0 border-black";
  };

  return (
    <div className="w-full border-2 border-black rounded-none bg-white grid grid-cols-2 md:grid-cols-4">
      {items.map((stat, index) => (
        <div
          key={stat.id}
          className={`w-full p-3.5 sm:p-5 lg:p-6 min-[2560px]:p-8 min-[3840px]:p-11 flex flex-col items-center justify-center text-center ${getCellBorders(index)}`}
        >
          <svg
            viewBox={stat.svg.viewBox}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 min-[2560px]:w-9 min-[2560px]:h-9 min-[3840px]:w-11 min-[3840px]:h-11 text-black mb-1.5 min-[3840px]:mb-2.5"
            aria-hidden="true"
          >
            <path d={stat.svg.path} />
          </svg>

          <span className="font-sans font-black text-black leading-tight text-[clamp(1.1rem,2vw,1.85rem)] min-[2560px]:text-4xl min-[3840px]:text-5xl">
            {stat.value}
          </span>

          <span className="font-code text-black/80 mt-1 min-[3840px]:mt-2 text-[clamp(0.75rem,1.05vw,1rem)] min-[2560px]:text-lg min-[3840px]:text-xl leading-snug">
            {stat.description}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Statistics;
