import content from "../../../contents/footer/footer.json";
import { useSectionNavigation } from "../../../hooks/useSectionNavigation";
import FooterBrand from "./FooterBrand";
import FooterColumns from "./FooterColumns";
import FooterContact from "./FooterContact";
import FooterBottom from "./FooterBottom";

function Footer() {
  const {
    id = "footer",
    brand,
    columns = [],
    contact,
    bottomBar,
  } = content.footer || {};

  const handleNavigate = useSectionNavigation();

  return (
    <footer
      id={id}
      className="w-full border-t-2 border-black bg-black text-white"
    >
      <div className="mx-auto w-full max-w-360 min-[2560px]:max-w-[2000px] px-4 sm:px-6 md:px-8 lg:px-10 min-[2560px]:px-24 pt-10 sm:pt-14 lg:pt-16 min-[2560px]:pt-24 pb-8 sm:pb-10 lg:pb-12 min-[2560px]:pb-16">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 sm:gap-12 lg:gap-12 xl:gap-16 min-[2560px]:gap-24">
          <FooterBrand brand={brand} />
          <FooterColumns columns={columns} onNavigate={handleNavigate} />
        </div>

        <FooterContact contact={contact} brandName={brand?.name} />
        <FooterBottom bottomBar={bottomBar} onNavigate={handleNavigate} />
      </div>
    </footer>
  );
}

export default Footer;
