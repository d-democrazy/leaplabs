import content from "../../../contents/why-us/whyUs.json";
import { useMarkdownModal } from "../../../hooks/useMarkdownModal";
import Headline from "../../Elements/Headline";
import Card from "../../Fragments/Card";
import ArticleDialog from "../../Fragments/ArticleDialog";

const articleFiles = import.meta.glob(
  "../../../contents/why-us/articles/*.md",
  { query: "?raw", import: "default", eager: true },
);

function WhyUs() {
  const { id, headline, items = [] } = content.whyUs || {};
  const { selectedItem, isOpen, openModal, closeModal } =
    useMarkdownModal(articleFiles);

  return (
    <section
      id={id}
      className="scroll-mt-4 w-full px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 py-8 sm:py-12 lg:py-14 min-[2560px]:py-20 min-[3840px]:py-24"
    >
      <div className="mx-auto flex w-full max-w-360 min-[2560px]:max-w-[2000px] flex-col xl:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-12 xl:gap-8 min-[2560px]:gap-14 min-[3840px]:gap-20">
        <div className="w-full xl:w-[24%] min-[2560px]:w-[22%] shrink-0">
          <Headline h2={headline} brace={false} align="left" />
        </div>

        {items.length > 0 && (
          <div className="w-full xl:flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-5 xl:gap-4 min-[2560px]:gap-8 min-[3840px]:gap-12 items-stretch">
            {items.map((item, index) => (
              <Card
                key={item.id || index}
                index={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
                onExpand={() => openModal(item, index)}
              />
            ))}
          </div>
        )}
      </div>

      <ArticleDialog
        isOpen={isOpen}
        onClose={closeModal}
        title={selectedItem?.title}
        icon={selectedItem?.icon}
        themeIndex={selectedItem?.index ?? 0}
        markdownContent={selectedItem?.content}
      />
    </section>
  );
}

export default WhyUs;
