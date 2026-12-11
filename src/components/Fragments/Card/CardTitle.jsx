function CardTitle({ children, compact = false }) {
  if (!children) return null;

  return (
    <h3
      className={`font-sans font-black tracking-tight text-left text-black leading-tight ${
        compact
          ? "text-[clamp(1.05rem,1.2vw,1.35rem)] min-[2560px]:text-2xl"
          : "uppercase text-[clamp(1.25rem,1.6vw,1.65rem)] min-[2560px]:text-3xl"
      }`}
    >
      {children}
    </h3>
  );
}

export default CardTitle;
