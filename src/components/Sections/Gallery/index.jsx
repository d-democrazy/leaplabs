import content from "../../../contents/gallery/gallery.json";
import { useSectionNavigation } from "../../../hooks/useSectionNavigation";
import Headline from "../../Elements/Headline";
import Button from "../../Elements/Buttons";

function Gallery() {
  const { id, headline, highlights, button, items } = content.gallery;
  const handleNavigate = useSectionNavigation();

  const getGridCellBorder = (index) => {
    switch (index) {
      case 0:
        return "border-b-2 sm:border-r-2 border-black";
      case 1:
        return "border-b-2 border-black";
      case 2:
        return "border-b-2 sm:border-b-0 sm:border-r-2 border-black";
      case 3:
        return "";
      default:
        return "";
    }
  };

  const visibleItems = items.slice(0, 4);

  return (
    <section
      id={id}
      className="scroll-mt-4 w-full px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 py-8 sm:py-12 lg:py-14 min-[2560px]:py-20 min-[3840px]:py-24"
    >
      <div className="mx-auto flex w-full max-w-360 min-[2560px]:max-w-[2000px] flex-col xl:flex-row items-stretch justify-between gap-8 sm:gap-10 lg:gap-12 xl:gap-10 min-[2560px]:gap-16 min-[3840px]:gap-24">
        <div className="w-full xl:w-[30%] min-[2560px]:w-[28%] shrink-0 flex flex-col items-center text-center xl:items-start xl:text-left justify-between gap-6 sm:gap-8">
          <div className="w-full flex flex-col items-center xl:items-start gap-3 sm:gap-4 min-[2560px]:gap-6">
            <Headline h2={headline} brace={false} align="left" />

            {highlights && highlights.length > 0 && (
              <ul className="flex flex-col items-center xl:items-start gap-1 sm:gap-1.5 min-[2560px]:gap-2.5 font-code font-semibold text-black/85 text-[clamp(0.9rem,1.1vw,1.125rem)] min-[2560px]:text-xl min-[3840px]:text-2xl leading-relaxed">
                {highlights.map((line, index) => (
                  <li key={index}>{line}</li>
                ))}
              </ul>
            )}
          </div>

          {button && (
            <div className="flex justify-center xl:justify-start">
              <Button
                text={button.label}
                variant={button.variant || "primary"}
                size="responsive"
                onClick={() => handleNavigate(button.href)}
                icon={
                  <span aria-hidden="true" className="font-code leading-none">
                    →
                  </span>
                }
              />
            </div>
          )}
        </div>

        {visibleItems.length > 0 && (
          <div className="w-full xl:flex-1 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-0 border-2 border-black bg-white overflow-hidden">
            {visibleItems.map((item, index) => (
              <div
                key={item.id || index}
                className={`group relative aspect-video overflow-hidden bg-neutral-100 ${getGridCellBorder(index)}`}
              >
                <img
                  src={item.src}
                  alt={item.alt || `Classroom activity ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />

                {item.caption && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t-2 border-black bg-white px-3 py-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                    <p className="truncate font-code text-xs font-bold min-[2560px]:text-base text-black">
                      {item.caption}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Gallery;
