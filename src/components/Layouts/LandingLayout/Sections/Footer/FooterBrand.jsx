import BrandLogo from "@/components/Elements/Logo";

function FooterBrand({ brand }) {
  if (!brand) return null;

  return (
    <div className="w-full lg:w-[32%] min-[2560px]:w-[30%] shrink-0 flex flex-col items-start gap-4 sm:gap-5 min-[2560px]:gap-7">
      {brand.logo && (
        <div className="inline-flex items-center border-2 border-white bg-white p-1.5 shadow-[3px_3px_0px_#FFDF20]">
          <BrandLogo
            alt={brand.logo.alt || brand.name}
            href={brand.logo.href || "/"}
          />
        </div>
      )}

      {brand.tagline && (
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <p className="font-code font-bold text-[#FFDF20] text-[clamp(0.85rem,1.05vw,1rem)] min-[2560px]:text-xl min-[3840px]:text-2xl">
            {brand.tagline}
          </p>
        </div>
      )}

      {brand.description && (
        <p className="font-code text-white/80 text-[clamp(0.85rem,1vw,0.98rem)] min-[2560px]:text-lg min-[3840px]:text-xl leading-relaxed max-w-md lg:max-w-none">
          {brand.description}
        </p>
      )}
    </div>
  );
}

export default FooterBrand;
