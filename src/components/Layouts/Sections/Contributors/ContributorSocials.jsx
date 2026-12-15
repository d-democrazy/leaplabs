import SocialIcon from "@/components/Elements/SocialIcon";

function ContributorSocials({ name, socials = [] }) {
  if (socials.length === 0) return null;

  return (
    <div className="mt-1 flex flex-wrap items-center gap-2.5 sm:gap-3 min-[2560px]:gap-4">
      {socials.map((social, idx) => {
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
            aria-label={`${name} - ${social.platform}`}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 min-[2560px]:h-12 min-[2560px]:w-12 items-center justify-center border-2 border-black bg-white text-black shadow-[2px_2px_0px_#181818] transition-all duration-150 hover:bg-[#FFDF20] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#181818] active:translate-x-px active:translate-y-px active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <SocialIcon platform={social.platform} />
          </a>
        );
      })}
    </div>
  );
}

export default ContributorSocials;
