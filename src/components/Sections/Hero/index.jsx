import content from "../../../contents/hero/hero.json";
import { useSectionNavigation } from "../../../hooks/useSectionNavigation";
import HeroContent from "./HeroContent";
import Statistics from "./Statistics";

function Hero() {
  const { id, pills, headline, description, buttons, statistics } =
    content.hero;
  const handleNavigate = useSectionNavigation();

  return (
    <section
      id={id}
      className="scroll-mt-16 min-[2560px]:scroll-mt-20 w-full min-h-[calc(100svh-3.5rem)] md:portrait:min-h-0 min-[2560px]:min-h-0 flex flex-col justify-between px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 min-[3840px]:px-32 pt-3 pb-4 sm:pt-5 sm:pb-6 md:portrait:py-10 lg:pt-6 lg:pb-6 min-[2560px]:py-24 min-[3840px]:py-32 text-center"
    >
      <div className="mx-auto flex w-full max-w-360 min-[2560px]:max-w-[1850px] min-[3840px]:max-w-[2200px] flex-1 md:portrait:flex-none min-[2560px]:flex-none flex-col justify-between gap-10 sm:gap-12 lg:gap-14 min-[2560px]:gap-20 min-[3840px]:gap-24">
        <HeroContent
          pills={pills}
          headline={headline}
          description={description}
          buttons={buttons}
          onNavigate={handleNavigate}
        />

        <Statistics items={statistics} />
      </div>
    </section>
  );
}

export default Hero;
