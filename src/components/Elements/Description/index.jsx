function Description({ text, keywords = [], className = "" }) {
  if (!text) {
    return null;
  }

  const defaultStyles =
    "font-sans text-center text-[clamp(1.2rem,min(2.25vw,3vh),1.875rem)] md:portrait:text-[1.525rem] lg:portrait:text-[clamp(1.2rem,min(2.25vw,3vh),1.875rem)] min-[2560px]:text-[2.25rem] min-[3840px]:text-[2.65rem] text-black tracking-wide leading-relaxed whitespace-pre-line mx-2 sm:mx-8 md:mx-auto max-w-5xl min-[2560px]:max-w-none";

  const pStyles = className ? className : defaultStyles;

  if (!keywords.length) {
    return <p className={pStyles}>{text}</p>;
  }

  const regex = new RegExp(`(${keywords.join("|")})`, "g");
  const parts = text.split(regex);

  return (
    <p className={pStyles}>
      {parts.map((part, index) =>
        keywords.includes(part) ? (
          <strong key={index} className="font-bold">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </p>
  );
}

export default Description;
