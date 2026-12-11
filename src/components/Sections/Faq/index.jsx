import { useState } from "react";
import content from "../../../contents/faq/faq.json";
import { useSectionNavigation } from "../../../hooks/useSectionNavigation";
import FaqHeader from "./FaqHeader";
import FaqCta from "./FaqCta";
import FaqItem from "./FaqItem";

const DESCRIPTION_KEYWORDS = ["Leap Labs"];

function Faq() {
  const {
    id = "faq",
    headline,
    description,
    items = [],
    cta,
  } = content.faq || {};

  const [openIndex, setOpenIndex] = useState(0);
  const handleNavigate = useSectionNavigation();

  const handleToggle = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  if (!items || items.length === 0) return null;

  return (
    <section
      id={id}
      className="scroll-mt-4 w-full px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 py-8 sm:py-12 lg:py-14 min-[2560px]:py-20 min-[3840px]:py-24"
    >
      <div className="mx-auto flex w-full max-w-360 min-[2560px]:max-w-[2000px] flex-col xl:flex-row items-start justify-between gap-8 sm:gap-10 lg:gap-12 xl:gap-10 min-[2560px]:gap-16 min-[3840px]:gap-24">
        <div className="contents xl:flex xl:w-[34%] min-[2560px]:w-[32%] xl:shrink-0 xl:sticky xl:top-24 xl:flex-col xl:items-start xl:text-left xl:gap-8">
          <FaqHeader
            headline={headline}
            description={description}
            keywords={DESCRIPTION_KEYWORDS}
          />

          <FaqCta cta={cta} onNavigate={handleNavigate} />
        </div>

        <div className="order-2 w-full xl:flex-1 border-2 border-black bg-white">
          {items.map((item, index) => (
            <FaqItem
              key={item.id || index}
              item={item}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
              isLast={index === items.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
