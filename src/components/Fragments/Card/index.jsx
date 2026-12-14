import Description from "@/components/Elements/Description";
import Pill from "@/components/Elements/Pill";
import { CARD_THEMES, ICON_MAP } from "./cardConfig";
import CardTitle from "./CardTitle";
import CardLink from "./CardLink";
import CardExpandButton from "./CardExpandButton";

function Card({
  index = 0,
  variant = "vertical", // "vertical" | "horizontal"
  icon,
  title,
  description,
  ageRange,
  badges = [],
  roles = [],
  image,
  link,
  onNavigate,
  onExpand,
  footerSlot,
  isLast = false,
}) {
  const theme = CARD_THEMES[index % CARD_THEMES.length];
  const IconComponent = typeof icon === "string" ? ICON_MAP[icon] : icon;
  const hasFooterLink = Boolean(link?.href || onNavigate);
  const hasExpand = Boolean(onExpand);
  const isHorizontal = variant === "horizontal";

  if (isHorizontal) {
    return (
      <article
        className={`group flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 lg:gap-8 min-[2560px]:gap-12 p-5 sm:p-6 lg:p-8 min-[2560px]:p-10 bg-white transition-colors duration-200 hover:bg-neutral-100/70 ${
          !isLast ? "border-b-2 border-black" : ""
        }`}
      >
        {/* Left: Portrait Image */}
        {image?.src && (
          <div className="w-28 h-32 sm:w-36 sm:h-40 lg:w-40 lg:h-44 min-[2560px]:w-52 min-[2560px]:h-60 shrink-0 border-2 border-black bg-neutral-100 overflow-hidden">
            <img
              src={image.src}
              alt={image.alt || title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
          </div>
        )}

        {/* Right: Content */}
        <div className="flex-1 min-w-0 flex flex-col items-start justify-between gap-3 sm:gap-3.5 min-[2560px]:gap-5">
          {/* Badges */}
          {badges.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {badges.map((badge, badgeIdx) => {
                const badgeTheme =
                  CARD_THEMES[(index + badgeIdx) % CARD_THEMES.length];

                return (
                  <Pill
                    key={`${badge}-${badgeIdx}`}
                    label={badge}
                    variant="brand"
                    size="sm"
                    className={badgeTheme.pillClass}
                  />
                );
              })}
            </div>
          )}

          {/* Title */}
          <CardTitle>{title}</CardTitle>

          {/* Optional Description */}
          {description && (
            <Description
              text={description}
              className="font-sans text-left text-[clamp(0.875rem,0.95vw,1rem)] min-[2560px]:text-lg text-black/80 leading-relaxed whitespace-pre-line"
            />
          )}

          {/* Optional Roles List */}
          {roles.length > 0 && (
            <ul className="flex flex-col gap-0.5 sm:gap-1 font-code text-black/80 text-[clamp(0.82rem,1vw,0.98rem)] min-[2560px]:text-lg min-[3840px]:text-xl leading-snug">
              {roles.map((role, idx) => (
                <li key={idx}>{role}</li>
              ))}
            </ul>
          )}

          {/* Custom Footer Slot (e.g., Social Icons) */}
          {footerSlot}
        </div>
      </article>
    );
  }

  // Default Vertical Layout
  const isFeatureCard = Boolean(IconComponent && !image?.src && !ageRange);

  return (
    <article
      className={`group flex h-full w-full flex-col justify-between ${theme.border} bg-white text-left transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 ${theme.shadow}`}
    >
      <div
        className={`${
          hasFooterLink || hasExpand
            ? "mb-4 sm:mb-5"
            : "pb-5 sm:pb-6 lg:pb-5 xl:pb-6 min-[2560px]:pb-8"
        } flex flex-col ${isFeatureCard ? "gap-3.5 sm:gap-4" : "gap-3"}`}
      >
        {/* 1. Header */}
        <div className="flex flex-col gap-2.5 px-4 pt-4 sm:px-5 sm:pt-5 lg:px-4 lg:pt-4 xl:px-5 xl:pt-5 min-[2560px]:px-8 min-[2560px]:pt-8">
          {IconComponent ? (
            <div className="flex items-center gap-3 sm:gap-3.5 min-[2560px]:gap-4">
              <div
                className={`inline-flex h-11 w-11 sm:h-12 sm:w-12 min-[2560px]:h-14 min-[2560px]:w-14 shrink-0 items-center justify-center rounded-none ${theme.iconBg}`}
              >
                <IconComponent
                  className="h-5 w-5 sm:h-6 sm:w-6 min-[2560px]:h-7 min-[2560px]:w-7"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </div>

              <CardTitle compact>{title}</CardTitle>
            </div>
          ) : (
            <CardTitle>{title}</CardTitle>
          )}

          {ageRange && (
            <div className="flex items-center">
              <Pill
                label={ageRange}
                variant="brand"
                size="sm"
                className={theme.pillClass}
              />
            </div>
          )}
        </div>

        {/* 2. Optional Full-Width Borderless Thumbnail Image */}
        {image?.src && (
          <div className="relative aspect-video landscape:aspect-auto landscape:h-52 lg:aspect-auto lg:h-56 xl:h-64 min-[2560px]:h-80 min-[3840px]:h-96 w-full shrink-0 overflow-hidden bg-neutral-100">
            <img
              src={image.src}
              alt={image.alt || title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}

        {/* 3. Description */}
        <div className="px-4 sm:px-5 lg:px-4 xl:px-5 min-[2560px]:px-8">
          <Description
            text={description}
            className="font-sans text-left text-[clamp(0.875rem,0.95vw,1rem)] min-[2560px]:text-lg text-black/80 leading-relaxed whitespace-pre-line"
          />
        </div>
      </div>

      {/* 4. Optional Footer Link */}
      {hasFooterLink && (
        <div className="px-4 pb-4 sm:px-5 sm:pb-5 lg:px-4 lg:pb-4 xl:px-5 xl:pb-5 min-[2560px]:px-8 min-[2560px]:pb-8">
          <CardLink link={link} onClick={onNavigate} />
        </div>
      )}

      {/* 5. Bottom-Right Expand Button */}
      {!hasFooterLink && hasExpand && (
        <CardExpandButton
          onExpand={onExpand}
          title={title}
          themeClass={theme.expandBtn}
        />
      )}
    </article>
  );
}

export default Card;
