const SPINNER_SIZES = {
  sm: "h-6 w-6 border-2",
  md: "h-10 w-10 border-[3px]",
  lg: "h-12 w-12 border-[3px]",
};

function Loader({
  isVisible = true,
  isFadingOut = false,
  label = "Loading...",
  fullScreen = true,
  size = "md",
  className = "",
}) {
  if (!isVisible) return null;

  const sizeClass = SPINNER_SIZES[size] || SPINNER_SIZES.md;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label || "Loading"}
      className={[
        "flex flex-col items-center justify-center transition-[opacity,visibility] duration-400 ease-in-out",
        fullScreen ? "fixed inset-0 z-9999 bg-white" : "w-full py-12",
        isFadingOut
          ? "pointer-events-none invisible opacity-0"
          : "visible opacity-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        aria-hidden="true"
        className={`${sizeClass} animate-spin rounded-full border-slate-200 border-t-slate-900`}
      />
      {label && (
        <span className="mt-3.5 text-sm font-medium tracking-[0.04em] text-slate-600">
          {label}
        </span>
      )}
    </div>
  );
}

export default Loader;
