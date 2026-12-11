function Pill(props) {
  const { label, variant, size = "md", className = "" } = props;

  if (!label) return null;

  const variantColors =
    variant === "brand"
      ? "bg-white text-black font-bold uppercase border-black"
      : "bg-black text-white uppercase border-black";

  const sizeStyles =
    size === "sm"
      ? "px-2 py-0.5 text-[clamp(0.65rem,0.8vw,0.75rem)] min-[2560px]:text-sm"
      : "px-[clamp(0.45rem,1.8vw,1rem)] py-[clamp(0.15rem,0.5vw,0.35rem)] text-[clamp(0.58rem,1.3vw,0.875rem)]";

  return (
    <span
      className={`font-code inline-flex items-center justify-center shrink-0 max-w-full whitespace-nowrap overflow-hidden text-ellipsis tracking-wide sm:tracking-wider border-[clamp(1px,0.15vw,2px)] transition-all select-none ${variantColors} ${sizeStyles} ${className}`}
    >
      {label}
    </span>
  );
}

export default Pill;
