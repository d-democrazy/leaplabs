import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { CARD_THEMES } from "@/components/Fragments/Card/cardConfig";
import ArticleDialogHeader from "./ArticleDialogHeader";
import ArticleMarkdown from "./ArticleMarkdown";

function ArticleDialog({
  isOpen,
  onClose,
  title,
  icon,
  themeIndex = 0,
  markdownContent,
}) {
  const closeButtonRef = useRef(null);
  const theme = CARD_THEMES[themeIndex % CARD_THEMES.length];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-dialog-title"
      className="fixed inset-0 z-50 flex flex-col bg-white"
    >
      {/* Top Pinned Header */}
      <ArticleDialogHeader title={title} icon={icon} theme={theme} />

      {/* Scrollable Article Body */}
      <main className="flex-1 overflow-y-auto overscroll-contain px-6 pt-8 pb-32 sm:px-10 md:px-16">
        <article className="mx-auto max-w-3xl">
          <ArticleMarkdown
            content={markdownContent}
            blockquoteClass={theme.blockquote}
          />
        </article>
      </main>

      {/* Subtle Bottom Fade Shield */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-24 bg-linear-to-t from-white via-white/85 to-transparent"
      />

      {/* Floating Bottom-Right Close Button */}
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Close article"
        className={`fixed right-6 bottom-6 sm:right-10 sm:bottom-8 z-20 cursor-pointer touch-manipulation select-none border-2 border-black p-2.5 transition-all duration-150 active:translate-x-px active:translate-y-px active:shadow-none ${theme.expandBtn}`}
      >
        <X className="h-6 w-6" strokeWidth={2.5} />
      </button>
    </div>
  );
}

export default ArticleDialog;
