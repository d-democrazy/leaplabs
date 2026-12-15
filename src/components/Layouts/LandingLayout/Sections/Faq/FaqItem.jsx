import Accordion from "@/components/Elements/Accordion";

function FaqItem({ item, index, isOpen, onToggle, isLast }) {
  const { id, question, answer } = item;

  return (
    <Accordion
      id={id || `faq-${index}`}
      title={question}
      isOpen={isOpen}
      onToggle={onToggle}
      hasBottomBorder={!isLast}
    >
      <p className="font-code text-black/85 text-[clamp(0.88rem,1.08vw,1.05rem)] min-[2560px]:text-xl min-[3840px]:text-2xl leading-relaxed whitespace-pre-line">
        {answer}
      </p>
    </Accordion>
  );
}

export default FaqItem;
