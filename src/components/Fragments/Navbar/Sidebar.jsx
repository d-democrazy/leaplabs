import { useEffect, useRef } from "react";
import { HeartHandshake, X } from "lucide-react";
import Button from "@/components/Elements/Buttons";
import NavLink from "@/components/Elements/Navlinks";

function Sidebar({
  isOpen,
  onClose,
  onNavigate,
  navlinks,
  primaryBtn,
  partnershipBtn,
}) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      }
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end lg:hidden transition-all duration-300 ${
        isOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Sliding Drawer Container */}
      <aside
        className={`relative z-10 flex h-full w-4/5 min-w-70 flex-col overflow-hidden border-l-2 border-black bg-white shadow-[-6px_0px_0px_0px_#181818] transition-transform duration-300 ease-in-out sm:w-96 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* 1. Pinned Drawer Header */}
        <div className="flex shrink-0 items-center justify-between border-b-2 border-black px-6 pt-6 pb-4 bg-white">
          <span className="text-lg font-extrabold tracking-tight uppercase">
            Menu
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            aria-label="Close navigation menu"
            className="touch-manipulation select-none border-2 border-black bg-white p-1.5 shadow-[3px_3px_0px_0px_#181818] transition-all duration-150 active:translate-x-px active:translate-y-px active:shadow-none"
          >
            <X className="h-5 w-5 text-black" />
          </button>
        </div>

        {/* 2. Scrollable Navigation Links */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 bg-white">
          <ul className="flex flex-col gap-5 font-bold">
            {navlinks.map((item) => (
              <NavLink
                key={item.href}
                label={item.label}
                href={item.href}
                dropdown={item.dropdown}
                onNavigate={onNavigate}
              />
            ))}
          </ul>
        </div>

        {/* 3. Pinned Drawer Footer */}
        <div className="mt-auto flex shrink-0 flex-col gap-3 border-t-2 border-black bg-white px-6 pt-4 pb-6">
          {primaryBtn && (
            <Button
              key={primaryBtn.id}
              text={primaryBtn.label}
              variant="primary"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => onNavigate?.(primaryBtn.href)}
            />
          )}
          {partnershipBtn && (
            <Button
              key={partnershipBtn.id}
              text={partnershipBtn.label}
              variant="secondary"
              expandOnHover={false}
              tabIndex={isOpen ? 0 : -1}
              icon={<HeartHandshake className="h-5 w-5" />}
              onClick={() => onNavigate?.(partnershipBtn.href)}
            />
          )}
        </div>
      </aside>
    </div>
  );
}

export default Sidebar;
