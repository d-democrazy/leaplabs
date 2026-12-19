import { useState } from "react";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import Pill from "@/components/Elements/Pill";
import Headline from "@/components/Elements/Headline";
import Description from "@/components/Elements/Description";
import Button from "@/components/Elements/Buttons";

function ProgramHero({ data }) {
  const {
    id,
    pill,
    headline,
    tagline,
    description,
    descriptionKeywords = [],
    buttons = [],
    bannerCards = [],
  } = data || {};

  const handleNavigate = useSectionNavigation();
  const [activeIndex, setActiveIndex] = useState(0);

  const totalCards = bannerCards.length;
  const activeCard = bannerCards[activeIndex] || null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalCards - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === totalCards - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id={id}
      className="scroll-mt-16 min-[2560px]:scroll-mt-20 w-full px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 min-[3840px]:px-32 pt-6 sm:pt-8 lg:pt-10 pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-360 min-[2560px]:max-w-[1850px] min-[3840px]:max-w-[2200px] grid-cols-1 xl:grid-cols-12 items-center gap-10 xl:gap-12 min-[2560px]:gap-20">
        {/* Left Column: Content & CTAs */}
        <div className="xl:col-span-6 flex flex-col items-center text-center xl:items-start xl:text-left">
          {pill && (
            <div className="mb-3 sm:mb-4">
              <Pill label={pill} variant="tagline" />
            </div>
          )}

          {(headline || tagline) && (
            <div className="w-full">
              <Headline h1={headline} h2={tagline} brace={false} align="left" />
            </div>
          )}

          {description && (
            <div className="mt-4 sm:mt-5 w-full">
              <Description
                text={description}
                keywords={descriptionKeywords}
                className="font-sans text-center xl:text-left text-[clamp(1.05rem,1.35vw,1.35rem)] min-[2560px]:text-2xl min-[3840px]:text-3xl text-black/85 tracking-wide leading-relaxed whitespace-pre-line max-w-2xl xl:max-w-none"
              />
            </div>
          )}

          {buttons.length > 0 && (
            <div className="mt-7 sm:mt-9 lg:mt-10 min-[2560px]:mt-14 flex flex-nowrap items-center justify-center xl:justify-start gap-2.5 sm:gap-4 lg:gap-5 min-[3840px]:gap-7 w-full">
              {buttons.map((button) => (
                <Button
                  key={button.id}
                  text={button.label}
                  variant={button.variant}
                  size="lg"
                  onClick={() => handleNavigate(button.href)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Interactive Student Showcase Banner */}
        {activeCard && (
          <div className="xl:col-span-6 w-full">
            <div className="relative w-full aspect-16/10 border-2 border-black bg-neutral-900 rounded-none overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              {/* Option A: Scratch Interactive Embed (Coding) */}
              {activeCard.scratchEmbed?.projectId && (
                <iframe
                  key={activeCard.scratchEmbed.projectId}
                  src={`https://scratch.mit.edu/projects/${activeCard.scratchEmbed.projectId}/embed`}
                  title={
                    activeCard.scratchEmbed.title || "Proyek Scratch Siswa"
                  }
                  allowTransparency="true"
                  frameBorder="0"
                  scrolling="no"
                  allowFullScreen
                  className="w-full h-full"
                />
              )}

              {/* Option B: Static Image Showcase (Mechanic / Other Programs) */}
              {!activeCard.scratchEmbed?.projectId &&
                activeCard.project?.src && (
                  <img
                    key={activeCard.project.src}
                    src={activeCard.project.src}
                    alt={activeCard.project.alt || "Karya Proyek Siswa"}
                    className="w-full h-full object-cover"
                  />
                )}

              {/* Top-Left Student Info Overlay */}
              {activeCard.studentInfo && (
                <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-10 border-2 border-black bg-white px-3 py-1.5 sm:px-3.5 sm:py-2 text-left shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <p className="font-sans font-bold text-black text-xs sm:text-sm min-[2560px]:text-lg leading-tight">
                    {activeCard.studentInfo.name}
                  </p>
                  <p className="font-code text-black/80 text-[11px] sm:text-xs min-[2560px]:text-base leading-tight mt-0.5">
                    {activeCard.studentInfo.school}
                  </p>
                </div>
              )}

              {/* Bottom-Right Student Photo Card */}
              {activeCard.studentPhoto && (
                <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 w-16 h-24 sm:w-20 sm:h-28 min-[2560px]:w-28 min-[2560px]:h-40 border-2 border-black bg-white overflow-hidden shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <img
                    src={activeCard.studentPhoto.src}
                    alt={activeCard.studentPhoto.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Carousel Navigation Arrows (< and >) */}
              {totalCards > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Proyek sebelumnya"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center border-2 border-black bg-white font-code font-bold text-black hover:bg-neutral-100 active:translate-y-[calc(-50%+1px)] cursor-pointer"
                  >
                    &lt;
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Proyek berikutnya"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center border-2 border-black bg-white font-code font-bold text-black hover:bg-neutral-100 active:translate-y-[calc(-50%+1px)] cursor-pointer"
                  >
                    &gt;
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProgramHero;
