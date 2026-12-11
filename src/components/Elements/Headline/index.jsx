function Headline({ h1, h2, brace = true, align = "center" }) {
  if (!h1 && !h2) {
    return null;
  }

  const isLeft = align === "left";

  const braceStyles =
    "text-yellow-300 select-none flex items-center font-black leading-none " +
    "text-[clamp(3.25rem,min(9.5vw,12vh),8.5rem)] min-[2560px]:text-[10.5rem] min-[3840px]:text-[12.5rem] " +
    "[text-shadow:1.5px_1.5px_0_#000,-1.5px_-1.5px_0_#000,1.5px_-1.5px_0_#000,-1.5px_1.5px_0_#000] " +
    "sm:[text-shadow:2.5px_2.5px_0_#000,-2.5px_-2.5px_0_#000,2.5px_-2.5px_0_#000,-2.5px_2.5px_0_#000] " +
    "min-[3840px]:[text-shadow:3px_3px_0_#000,-3px_-3px_0_#000,3px_-3px_0_#000,-3px_3px_0_#000]";

  return (
    <div
      className={`flex items-center font-code w-full ${
        isLeft
          ? "justify-center xl:justify-start my-0 px-0"
          : "justify-center my-[clamp(0.85rem,2.4vh,2rem)] md:portrait:my-7 lg:portrait:my-7 min-[2560px]:my-8 min-[3840px]:my-10 px-1 sm:px-6"
      }`}
    >
      {brace && (
        <span
          className={`${braceStyles} pr-2 sm:pr-4 md:pr-6 min-[2560px]:pr-8 min-[3840px]:pr-10`}
          aria-hidden="true"
        >
          {"{"}
        </span>
      )}

      <div
        className={`flex flex-col justify-center gap-1.5 sm:gap-2.5 min-[3840px]:gap-4 ${
          isLeft
            ? "items-center text-center xl:items-start xl:text-left"
            : "items-center text-center"
        }`}
      >
        {h1 && (
          <h1 className="font-sans font-black tracking-tight leading-[1.04] text-[clamp(2rem,min(5.8vw,8vh),4.75rem)] min-[2560px]:text-[6.25rem] min-[3840px]:text-[7.5rem] text-black whitespace-pre-line">
            {h1}
          </h1>
        )}

        {h2 && (
          <h2
            className={`font-sans tracking-tight text-black/85 whitespace-pre-line ${
              isLeft
                ? "font-black leading-[1.15] text-[clamp(1.35rem,2vw,2.25rem)] min-[2560px]:text-4xl min-[3840px]:text-5xl"
                : "font-bold leading-[1.15] text-[clamp(1.15rem,min(3vw,4.2vh),2.5rem)] min-[2560px]:text-[3.25rem] min-[3840px]:text-[4rem]"
            }`}
          >
            {h2}
          </h2>
        )}
      </div>

      {brace && (
        <span
          className={`${braceStyles} pl-2 sm:pl-4 md:pl-6 min-[2560px]:pl-8 min-[3840px]:pl-10`}
          aria-hidden="true"
        >
          {"}"}
        </span>
      )}
    </div>
  );
}

export default Headline;
