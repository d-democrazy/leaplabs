import { MapPin, Mail, Phone, ArrowUp } from "lucide-react";
import SocialIcon from "@/components/Elements/SocialIcon";

function FooterContact({ contact, brandName }) {
  if (!contact) return null;

  const phoneHref = contact.phone
    ? `tel:${contact.phone.replace(/[^+\d]/g, "")}`
    : null;

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mt-10 sm:mt-12 lg:mt-14 min-[2560px]:mt-20 pt-6 sm:pt-8 min-[2560px]:pt-10 border-t-2 border-white/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      {/* Contact Details */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-8 min-[2560px]:gap-x-12 font-code text-white/85 text-[clamp(0.82rem,0.98vw,0.95rem)] min-[2560px]:text-lg min-[3840px]:text-xl">
        {contact.address && (
          <div className="inline-flex items-center gap-2">
            <MapPin
              className="h-4 w-4 sm:h-4.5 sm:w-4.5 min-[2560px]:h-6 min-[2560px]:w-6 text-[#FFDF20] shrink-0"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span>{contact.address}</span>
          </div>
        )}

        {contact.phone && (
          <a
            href={phoneHref}
            className="inline-flex items-center gap-2 hover:text-[#FFDF20] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDF20]"
          >
            <Phone
              className="h-4 w-4 sm:h-4.5 sm:w-4.5 min-[2560px]:h-6 min-[2560px]:w-6 text-[#FFDF20] shrink-0"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span>{contact.phone}</span>
          </a>
        )}

        {contact.email && (
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 hover:text-[#FFDF20] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDF20]"
          >
            <Mail
              className="h-4 w-4 sm:h-4.5 sm:w-4.5 min-[2560px]:h-6 min-[2560px]:w-6 text-[#FFDF20] shrink-0"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span>{contact.email}</span>
          </a>
        )}
      </div>

      {/* Social Media Buttons + Back-to-Top Action */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 min-[2560px]:gap-4">
        {contact.socials &&
          contact.socials.map((social, idx) => {
            const isExternal =
              social.url &&
              !social.url.startsWith("#") &&
              !social.url.startsWith("mailto:");

            return (
              <a
                key={`${social.platform}-${idx}`}
                href={social.url || "#"}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={`${brandName || "Leap Labs"} - ${social.platform}`}
                className="inline-flex h-9 w-9 sm:h-10 sm:w-10 min-[2560px]:h-12 min-[2560px]:w-12 items-center justify-center border-2 border-white bg-black text-white shadow-[2px_2px_0px_#FFDF20] transition-all duration-150 hover:bg-[#FFDF20] hover:text-black hover:border-black hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#FFFFFF] active:translate-x-px active:translate-y-px active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDF20]"
              >
                <SocialIcon platform={social.platform} />
              </a>
            );
          })}

        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
          className="ml-1 inline-flex h-9 w-9 sm:h-10 sm:w-10 min-[2560px]:h-12 min-[2560px]:w-12 items-center justify-center border-2 border-black bg-[#FFDF20] text-black shadow-[2px_2px_0px_#FFFFFF] transition-all duration-150 hover:bg-white hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#FFDF20] active:translate-x-px active:translate-y-px active:shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDF20]"
        >
          <ArrowUp
            className="h-4 w-4 sm:h-4.5 sm:w-4.5 min-[2560px]:h-6 min-[2560px]:w-6"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}

export default FooterContact;
