import content from "../../../contents/programs/programs.json";
import { useSectionNavigation } from "../../../hooks/useSectionNavigation";
import Headline from "../../Elements/Headline";
import Description from "../../Elements/Description";
import Button from "../../Elements/Buttons";
import Card from "../../Fragments/Card";

function Programs() {
  const {
    id,
    headline,
    description,
    items = [],
    buttons = [],
  } = content.programs || {};

  const handleNavigate = useSectionNavigation();

  return (
    <section
      id={id}
      className="scroll-mt-4 w-full px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 py-8 sm:py-12 lg:py-14 min-[2560px]:py-20 min-[3840px]:py-24 text-center"
    >
      <div className="mx-auto flex w-full max-w-360 min-[2560px]:max-w-[2000px] flex-col items-center gap-10 sm:gap-12 lg:gap-14 min-[2560px]:gap-20 min-[3840px]:gap-24">
        <div className="flex w-full flex-col items-center justify-center gap-3 sm:gap-4 min-[2560px]:gap-6">
          <div className="w-full max-w-4xl min-[2560px]:max-w-6xl min-[3840px]:max-w-7xl">
            <Headline h2={headline} brace={false} />
          </div>

          <div className="w-full max-w-3xl min-[2560px]:max-w-5xl min-[3840px]:max-w-6xl">
            <Description
              text={description}
              className="font-sans text-center text-[clamp(0.95rem,1.25vw,1.25rem)] min-[2560px]:text-2xl min-[3840px]:text-3xl text-black tracking-wide leading-relaxed whitespace-pre-line mx-2 sm:mx-8 md:mx-auto"
            />
          </div>
        </div>

        {items.length > 0 && (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-6 xl:gap-8 min-[2560px]:gap-10 min-[3840px]:gap-14 items-stretch">
            {items.map((program, index) => (
              <Card
                key={program.id || index}
                index={index}
                title={program.title}
                description={program.description}
                ageRange={program.ageRange}
                image={program.image}
                link={program.link}
                onNavigate={handleNavigate}
              />
            ))}
          </div>
        )}

        {buttons.length > 0 && (
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-4 sm:gap-6 min-[2560px]:gap-8 w-full px-2">
            {buttons.map((button) => (
              <Button
                key={button.id}
                text={button.label}
                variant={button.variant}
                size="responsive"
                onClick={() => handleNavigate(button.href)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Programs;
