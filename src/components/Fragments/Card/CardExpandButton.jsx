import { Expand } from "lucide-react";

function CardExpandButton({ onExpand, title, themeClass }) {
  if (!onExpand) return null;

  return (
    <div className="flex justify-end px-4 pb-4 sm:px-5 sm:pb-5 lg:px-4 lg:pb-4 xl:px-5 xl:pb-5 min-[2560px]:px-8 min-[2560px]:pb-8">
      <button
        type="button"
        onClick={onExpand}
        aria-label={`Read full article about ${title}`}
        className={`cursor-pointer touch-manipulation select-none border-2 border-black p-1.5 min-[2560px]:p-2.5 transition-all duration-150 active:translate-x-px active:translate-y-px active:shadow-none ${themeClass}`}
      >
        <Expand
          className="h-4 w-4 sm:h-4.5 sm:w-4.5 min-[2560px]:h-6 min-[2560px]:w-6"
          strokeWidth={2.5}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export default CardExpandButton;
