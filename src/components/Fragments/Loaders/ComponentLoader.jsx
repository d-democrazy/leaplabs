import { Spinner } from "@/components/Elements/Spinner";

export function ComponentLoader({
  label = "Loading...",
  size = "md",
  className = "",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full flex-col items-center justify-center py-12 ${className}`}
    >
      <Spinner size={size} />
      {label && (
        <span className="mt-3 text-sm font-medium tracking-[0.04em] text-slate-600">
          {label}
        </span>
      )}
    </div>
  );
}
