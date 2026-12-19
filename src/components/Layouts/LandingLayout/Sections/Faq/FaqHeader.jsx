import Headline from "@/components/Elements/Headline";
import Description from "@/components/Elements/Description";

function FaqHeader({ headline, description, keywords = [] }) {
  return (
    <div className="order-1 w-full flex flex-col items-center text-center xl:items-start xl:text-left gap-3 sm:gap-4 min-[2560px]:gap-6">
      <Headline h2={headline} brace={false} align="left" />

      {description && (
        <div className="w-full max-w-xl xl:max-w-none">
          <Description
            text={description}
            keywords={keywords}
            className="font-code font-semibold text-center xl:text-left text-[clamp(0.9rem,1.15vw,1.125rem)] min-[2560px]:text-xl min-[3840px]:text-2xl text-black/80 leading-relaxed"
          />
        </div>
      )}
    </div>
  );
}

export default FaqHeader;
