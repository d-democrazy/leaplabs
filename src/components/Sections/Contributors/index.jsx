import content from "../../../contents/contributors/contributors.json";
import Headline from "../../Elements/Headline";
import Description from "../../Elements/Description";
import ContributorRow from "./ContributorRow";

function Contributor() {
  const {
    id = "contributors",
    headline,
    description,
    items = [],
  } = content.contributors || {};

  if (!items || items.length === 0) return null;

  return (
    <section
      id={id}
      className="scroll-mt-4 w-full px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 py-8 sm:py-12 lg:py-14 min-[2560px]:py-20 min-[3840px]:py-24"
    >
      <div className="mx-auto flex w-full max-w-360 min-[2560px]:max-w-[2000px] flex-col xl:flex-row items-start justify-between gap-8 sm:gap-10 lg:gap-12 xl:gap-10 min-[2560px]:gap-16 min-[3840px]:gap-24">
        {/* Left Column: Headline & Description */}
        <div className="w-full xl:w-[34%] min-[2560px]:w-[32%] shrink-0 xl:sticky xl:top-24 flex flex-col items-center text-center xl:items-start xl:text-left gap-3 sm:gap-4 min-[2560px]:gap-6">
          <Headline h2={headline} brace={false} align="left" />

          {description && (
            <div className="w-full max-w-xl xl:max-w-none">
              <Description
                text={description}
                className="font-code font-semibold text-center xl:text-left text-[clamp(0.9rem,1.15vw,1.125rem)] min-[2560px]:text-xl min-[3840px]:text-2xl text-black/80 leading-relaxed"
              />
            </div>
          )}
        </div>

        {/* Right Column: Scrollable Stacked Contributor Cards */}
        <div
          tabIndex={0}
          aria-label={headline || "Kontributor Kami"}
          className="w-full xl:flex-1 border-2 border-black bg-white max-h-112 sm:max-h-136 lg:max-h-152 xl:max-h-168 min-[2560px]:max-h-224 overflow-y-auto overscroll-y-contain scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          {items.map((contributor, index) => (
            <ContributorRow
              key={contributor.id || index}
              contributor={contributor}
              cardIndex={index}
              isLast={index === items.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contributor;
