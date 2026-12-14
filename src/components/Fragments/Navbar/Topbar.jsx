import { HeartHandshake, Menu } from "lucide-react";
import Button from "@/components/Elements/Buttons";
import NavLink from "@/components/Elements/Navlinks";

function Topbar({
  navlinks,
  primaryBtn,
  partnershipBtn,
  onNavigate,
  isOpen,
  onOpenMenu,
  menuButtonRef,
}) {
  const navButtonStyles = "whitespace-nowrap shrink-0";

  return (
    <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-4 md:gap-5 lg:gap-4 xl:gap-8 min-[2560px]:gap-12 min-[3840px]:gap-16">
      <nav className="hidden min-w-0 flex-1 items-center justify-between border-2 border-black bg-white py-2.5 font-bold shadow-[4px_4px_0px_0px_#181818] min-[3840px]:shadow-[6px_6px_0px_0px_#181818] lg:flex lg:gap-3 lg:px-3.5 xl:gap-8 xl:px-6 xl:py-3 min-[2560px]:gap-12 min-[2560px]:px-10 min-[2560px]:py-4 min-[3840px]:gap-16 min-[3840px]:px-12 min-[3840px]:py-5">
        <ul className="mr-auto flex min-w-0 items-center whitespace-nowrap lg:gap-2 xl:gap-4 min-[2560px]:gap-8 min-[3840px]:gap-10">
          {navlinks.map((item) => (
            <NavLink
              key={item.href}
              label={item.label}
              href={item.href}
              dropdown={item.dropdown}
              textSize="responsive"
              onNavigate={onNavigate}
            />
          ))}
        </ul>

        <div className="ml-auto flex min-w-fit shrink-0 items-center gap-2 sm:gap-2.5 lg:gap-2 xl:gap-3 min-[2560px]:gap-5 min-[3840px]:gap-6">
          {partnershipBtn && (
            <Button
              key={partnershipBtn.id}
              text={partnershipBtn.label}
              variant="secondary"
              size="md"
              expandOnHover={true}
              className={navButtonStyles}
              icon={
                <HeartHandshake className="h-4 w-4 xl:h-5 xl:w-5 min-[2560px]:h-6 min-[2560px]:w-6 min-[3840px]:h-7 min-[3840px]:w-7" />
              }
              onClick={() => onNavigate(partnershipBtn.href)}
            />
          )}
          {primaryBtn && (
            <Button
              key={primaryBtn.id}
              text={primaryBtn.label}
              variant="primary"
              size="md"
              className={navButtonStyles}
              onClick={() => onNavigate(primaryBtn.href)}
            />
          )}
        </div>
      </nav>

      <button
        ref={menuButtonRef}
        type="button"
        onClick={onOpenMenu}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        className="flex min-w-11 touch-manipulation select-none items-center justify-center border-2 border-black bg-white p-2.5 shadow-[4px_4px_0px_0px_#181818] transition-all duration-150 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_0px_#181818] lg:hidden"
      >
        <Menu className="h-6 w-6 text-black" />
      </button>
    </div>
  );
}

export default Topbar;
