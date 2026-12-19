import Button from "@/components/Elements/Buttons";

function FaqCta({ cta, onNavigate }) {
  if (!cta) return null;

  return (
    <div className="order-3 w-full max-w-md mx-auto xl:mx-0 xl:max-w-none border-2 border-black bg-white p-4 sm:p-5 min-[2560px]:p-7 flex flex-col items-center text-center xl:items-start xl:text-left gap-3 sm:gap-4">
      {cta.text && (
        <p className="font-sans font-bold text-black text-[clamp(0.95rem,1.15vw,1.125rem)] min-[2560px]:text-xl min-[3840px]:text-2xl">
          {cta.text}
        </p>
      )}

      {cta.button && (
        <Button
          text={cta.button.label}
          variant={cta.button.variant || "primary"}
          size="responsive"
          onClick={() => onNavigate(cta.button.href)}
          icon={
            <span aria-hidden="true" className="font-code leading-none">
              →
            </span>
          }
        />
      )}
    </div>
  );
}

export default FaqCta;
