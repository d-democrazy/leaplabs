import Topbar from "./Topbar";

function Navbar({
  navlinks = [],
  primaryBtn,
  partnershipBtn,
  onNavigate,
  isOpen,
  setIsOpen,
  menuButtonRef,
}) {
  return (
    <Topbar
      navlinks={navlinks}
      primaryBtn={primaryBtn}
      partnershipBtn={partnershipBtn}
      onNavigate={onNavigate}
      isOpen={isOpen}
      onOpenMenu={() => setIsOpen(true)}
      menuButtonRef={menuButtonRef}
    />
  );
}

export default Navbar;
