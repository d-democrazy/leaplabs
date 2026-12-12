const SPINNER_SIZES = {
  xs: "h-4 w-4 border-2",
  sm: "h-6 w-6 border-2",
  md: "h-10 w-10 border-[3px]",
  lg: "h-12 w-12 border-[3px]",
};

export function Spinner({ size = "md", className = "" }) {
  const sizeClass = SPINNER_SIZES[size] || SPINNER_SIZES.md;

  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-spin rounded-full border-slate-200 border-t-slate-900 ${sizeClass} ${className}`}
    />
  );
}
