import content from "../../../contents/partners/partners.json";
import { useMarqueeTicker } from "../../../hooks/useMarqueeTicker";
import Headline from "../../Elements/Headline";

function Partner({ speed = 1.5, pauseOnHover = true }) {
  const {
    id = "partners",
    headline = "Mitra Kami",
    items = [],
  } = content.partners || {};

  const { trackRef, tickerProps } = useMarqueeTicker({
    itemCount: items.length,
    speed,
    pauseOnHover,
  });

  if (!items || items.length === 0) return null;

  // Duplicate 4x so even 3 items cover ultra-wide 2560px/3840px screens edge-to-edge
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <section
      id={id}
      className="scroll-mt-4 w-full py-8 sm:py-12 lg:py-14 min-[2560px]:py-20 min-[3840px]:py-24"
    >
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 mb-4 sm:mb-6">
        <div className="mx-auto w-full max-w-360 min-[2560px]:max-w-[2000px]">
          <div className="w-full [&_div]:justify-start! [&_div]:items-start! [&_h2]:text-left!">
            <Headline h2={headline} brace={false} align="left" />
          </div>
        </div>
      </div>

      <div
        className="relative w-full overflow-hidden border-y-2 border-x-0 border-black bg-white py-4 sm:py-5 lg:py-6 min-[2560px]:py-8 select-none touch-pan-y cursor-grab active:cursor-grabbing"
        {...tickerProps}
      >
        <div
          ref={trackRef}
          className="flex w-max flex-nowrap items-center gap-8 sm:gap-12 lg:gap-16 min-[2560px]:gap-24 will-change-transform"
        >
          {repeatedItems.map((partner, index) => (
            <div
              key={`${partner.id || index}-${index}`}
              className="group shrink-0 flex items-center gap-3.5 sm:gap-4 lg:gap-5 min-[2560px]:gap-7"
            >
              <img
                src={partner.logo}
                alt={partner.alt || partner.title}
                draggable={false}
                className="shrink-0 h-11 sm:h-13 lg:h-15 min-[2560px]:h-20 w-auto object-contain pointer-events-none"
              />

              <span className="font-sans font font-semibold tracking-wider text-black whitespace-nowrap text-[clamp(0.9rem,1.2vw,1.25rem)] min-[2560px]:text-2xl min-[3840px]:text-3xl">
                {partner.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Partner;
