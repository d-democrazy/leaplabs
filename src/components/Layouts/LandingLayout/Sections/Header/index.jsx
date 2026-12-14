import { useState, useRef, useCallback } from "react";
import { useSmartHeader } from "@/hooks/useSmartHeader";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import BrandLogo from "@/components/Elements/Logo";
import Navbar from "@/components/Fragments/Navbar";
import Sidebar from "@/components/Fragments/Navbar/Sidebar";

function Header({ data, heroId = "hero" }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const { logo = {}, navlinks = [], buttons = [] } = data || {};
  const primaryBtn = buttons[0];
  const partnershipBtn = buttons[1];

  const isVisible = useSmartHeader({
    heroId,
    isMenuOpen: isOpen,
  });

  const handleClose = useCallback(() => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const handleNavigate = useSectionNavigation(handleClose);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full px-4 py-3 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 min-[2560px]:py-5 min-[3840px]:px-32 min-[3840px]:py-7 transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        <div className="mx-auto flex w-full max-w-360 min-[2560px]:max-w-[1850px] min-[3840px]:max-w-[2200px] items-center justify-between gap-3 sm:gap-4 md:gap-5 lg:gap-4 xl:gap-8 min-[2560px]:gap-12 min-[3840px]:gap-16">
          <div className="min-w-fit shrink-0">
            <BrandLogo
              alt={logo.alt}
              href={logo.href}
              onNavigate={handleNavigate}
            />
          </div>

          <Navbar
            navlinks={navlinks}
            primaryBtn={primaryBtn}
            partnershipBtn={partnershipBtn}
            onNavigate={handleNavigate}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            menuButtonRef={menuButtonRef}
          />
        </div>
      </header>

      <Sidebar
        isOpen={isOpen}
        onClose={handleClose}
        onNavigate={handleNavigate}
        navlinks={navlinks}
        primaryBtn={primaryBtn}
        partnershipBtn={partnershipBtn}
      />
    </>
  );
}

export default Header;
