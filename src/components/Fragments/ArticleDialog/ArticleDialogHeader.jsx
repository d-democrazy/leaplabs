import { ICON_MAP } from "@/components/Fragments/Card/cardConfig";

function ArticleDialogHeader({ title, icon, theme }) {
  const IconComponent = typeof icon === "string" ? ICON_MAP[icon] : icon;

  return (
    <header
      className={`flex shrink-0 items-center gap-3.5 bg-white px-6 py-4 sm:px-10 ${theme.headerAccent}`}
    >
      {IconComponent && (
        <div
          className={`inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-none ${theme.iconBg}`}
        >
          <IconComponent
            className="h-5 w-5 sm:h-6 sm:w-6"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </div>
      )}
      <span
        id="article-dialog-title"
        className="font-sans text-lg sm:text-xl font-black tracking-tight uppercase text-black"
      >
        {title}
      </span>
    </header>
  );
}

export default ArticleDialogHeader;
