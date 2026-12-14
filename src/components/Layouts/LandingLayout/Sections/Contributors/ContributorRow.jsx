import Card from "@/components/Fragments/Card";
import ContributorSocials from "./ContributorSocials";

function ContributorRow({ contributor, cardIndex, isLast }) {
  const { name, badges = [], roles = [], image, socials = [] } = contributor;

  return (
    <Card
      variant="horizontal"
      index={cardIndex}
      isLast={isLast}
      title={name}
      badges={badges}
      roles={roles}
      image={{
        src: image?.src,
        alt: image?.alt || `Foto ${name}`,
      }}
      footerSlot={<ContributorSocials name={name} socials={socials} />}
    />
  );
}

export default ContributorRow;
