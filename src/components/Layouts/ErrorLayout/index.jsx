import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import Headline from "@/components/Elements/Headline";
import Description from "@/components/Elements/Description";
import Button from "@/components/Elements/Buttons";
import DotBackground from "@/components/Background";

function ErrorLayout({ data }) {
  const { id, code, badge, headline, description, buttons = [] } = data || {};

  const handleNavigate = useSectionNavigation();

  return (
    <section
      id={id}
      className="relative isolate scroll-mt-16 min-[2560px]:scroll-mt-20 w-full min-h-[calc(100svh-4.5rem)] flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 min-[3840px]:px-32 py-12 sm:py-16 lg:py-20 min-[2560px]:py-28 min-[3840px]:py-36 text-center"
    >
      {/* Background Layer */}
      <DotBackground />

      <div className="mx-auto flex w-full max-w-3xl min-[2560px]:max-w-5xl min-[3840px]:max-w-6xl flex-col items-center">
        {/* Main Neo-Brutalist Frame */}
        <div className="w-full border-2 border-black bg-white shadow-[6px_6px_0px_0px_#181818] sm:shadow-[8px_8px_0px_0px_#181818] min-[2560px]:shadow-[12px_12px_0px_0px_#181818]">
          {/* Top Status Bar */}
          {badge && (
            <div className="flex items-center justify-between border-b-2 border-black bg-black px-4 py-2.5 sm:px-6 sm:py-3 min-[2560px]:px-8 min-[2560px]:py-4 text-white">
              <span className="font-code text-xs sm:text-sm min-[2560px]:text-lg font-semibold tracking-wider uppercase">
                {badge}
              </span>

              <div
                className="flex items-center gap-1.5 sm:gap-2"
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 border border-white bg-white" />
                <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 border border-white bg-transparent" />
                <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 border border-white bg-transparent" />
              </div>
            </div>
          )}

          {/* Center ErrorLayout Content */}
          <div className="flex flex-col items-center justify-center gap-5 sm:gap-6 lg:gap-8 min-[2560px]:gap-10 px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 min-[2560px]:px-20 min-[2560px]:py-24">
            {/* Giant 404 Display */}
            {code && (
              <div className="inline-block border-2 border-black bg-white px-5 py-2 sm:px-8 sm:py-3 min-[2560px]:px-12 min-[2560px]:py-5">
                <span className="font-code font-bold tracking-tighter text-black leading-none text-[clamp(4rem,12vw,7.5rem)] min-[2560px]:text-[10rem] min-[3840px]:text-[12rem] select-none">
                  {code}
                </span>
              </div>
            )}

            {/* Headline & Description */}
            <div className="flex w-full flex-col items-center gap-3 sm:gap-4 min-[2560px]:gap-6">
              {headline && (
                <div className="w-full max-w-2xl min-[2560px]:max-w-4xl">
                  <Headline h2={headline} brace={false} />
                </div>
              )}

              {description && (
                <div className="w-full max-w-xl min-[2560px]:max-w-3xl">
                  <Description
                    text={description}
                    className="font-sans text-center text-[clamp(0.95rem,1.25vw,1.25rem)] min-[2560px]:text-2xl min-[3840px]:text-3xl text-black/80 tracking-wide leading-relaxed whitespace-pre-line"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {buttons.length > 0 && (
              <div className="mt-1 flex flex-wrap sm:flex-nowrap items-center justify-center gap-4 sm:gap-6 min-[2560px]:gap-8 w-full">
                {buttons.map((button) => (
                  <Button
                    key={button.id}
                    text={button.label}
                    variant={button.variant || "primary"}
                    size="responsive"
                    onClick={() => handleNavigate(button.href)}
                    icon={
                      button.icon && (
                        <span
                          aria-hidden="true"
                          className="font-code leading-none"
                        >
                          {button.icon}
                        </span>
                      )
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ErrorLayout;
