import { Plus, Minus } from "lucide-react";

function FaqItem({ item, index, isOpen, onToggle, isLast }) {
  const { id, question, answer } = item;
  const panelId = `${id || `faq-${index}`}-panel`;
  const buttonId = `${id || `faq-${index}`}-button`;

  return (
    <div
      className={`bg-white transition-colors duration-200 ${
        !isLast ? "border-b-2 border-black" : ""
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className={`group flex w-full items-center justify-between gap-4 sm:gap-6 p-5 sm:p-6 lg:p-7 min-[2560px]:p-9 text-left transition-colors duration-150 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black ${
            isOpen ? "bg-yellow-300" : "bg-white hover:bg-neutral-100/80"
          }`}
        >
          <span className="font-sans font-bold text-black text-[clamp(0.98rem,1.25vw,1.25rem)] min-[2560px]:text-2xl min-[3840px]:text-3xl leading-snug">
            {question}
          </span>

          <span
            aria-hidden="true"
            className={`inline-flex h-8 w-8 sm:h-9 sm:w-9 min-[2560px]:h-12 min-[2560px]:w-12 shrink-0 items-center justify-center border-2 border-black transition-all duration-150 ${
              isOpen
                ? "bg-black text-white shadow-none translate-x-px translate-y-px"
                : "bg-white text-black shadow-[2px_2px_0px_#181818] group-hover:bg-yellow-300"
            }`}
          >
            {isOpen ? (
              <Minus
                className="h-4 w-4 sm:h-4.5 sm:w-4.5 min-[2560px]:h-6 min-[2560px]:w-6"
                strokeWidth={2.5}
              />
            ) : (
              <Plus
                className="h-4 w-4 sm:h-4.5 sm:w-4.5 min-[2560px]:h-6 min-[2560px]:w-6"
                strokeWidth={2.5}
              />
            )}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t-2 border-black bg-white p-5 sm:p-6 lg:p-7 min-[2560px]:p-9">
            <p className="font-code text-black/85 text-[clamp(0.88rem,1.08vw,1.05rem)] min-[2560px]:text-xl min-[3840px]:text-2xl leading-relaxed whitespace-pre-line">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FaqItem;
