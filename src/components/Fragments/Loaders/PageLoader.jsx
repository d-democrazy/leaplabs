import { Spinner } from "@/components/Elements/Spinner";

export function PageLoader({
  isVisible = true,
  isFadingOut = false,
  label = "Loading...",
  size = "lg",
}) {
  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={[
        "fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xs transition-[opacity,visibility] duration-400 ease-in-out",
        isFadingOut
          ? "pointer-events-none invisible opacity-0"
          : "visible opacity-100",
      ].join(" ")}
    >
      <Spinner size={size} />
      {label && (
        <span className="mt-3.5 text-sm font-medium tracking-[0.04em] text-slate-600">
          {label}
        </span>
      )}
    </div>
  );
}
