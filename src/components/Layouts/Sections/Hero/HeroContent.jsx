import Pill from "@/components/Elements/Pill";
import Headline from "@/components/Elements/Headline";
import Description from "@/components/Elements/Description";
import Button from "@/components/Elements/Buttons";

const DESCRIPTION_KEYWORDS = [
  "Leap Labs",
  "Mempermudah Ananda",
  "Belajar Teknologi",
  "Praktis dan Menyenangkan",
];

function HeroContent({ pills, headline, description, buttons, onNavigate }) {
  return (
    <div className="my-auto md:portrait:my-0 min-[2560px]:my-0 flex w-full flex-col items-center justify-center">
      {/* Pills */}
      <div className="w-full max-w-4xl min-[3840px]:max-w-5xl flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 min-[3840px]:gap-3.5 px-1">
        {pills.map((pill) => (
          <Pill key={pill.id} label={pill.label} variant={pill.id} />
        ))}
      </div>

      {/* Headline */}
      <div className="w-full max-w-5xl min-[2560px]:max-w-6xl min-[3840px]:max-w-7xl">
        <Headline h1={headline} />
      </div>

      {/* Description */}
      <div className="w-full max-w-3xl min-[2560px]:max-w-4xl min-[3840px]:max-w-5xl">
        <Description text={description} keywords={DESCRIPTION_KEYWORDS} />
      </div>

      {/* Action Buttons */}
      <div className="mt-7 sm:mt-10 lg:mt-12 min-[2560px]:mt-14 min-[3840px]:mt-16 flex flex-nowrap items-center justify-center gap-2 sm:gap-4 lg:gap-5 min-[3840px]:gap-7 w-full">
        {buttons.map((button) => (
          <Button
            key={button.id}
            text={button.label}
            variant={button.variant}
            size="lg"
            onClick={() => onNavigate(button.href)}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroContent;
