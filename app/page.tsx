import { MaskedHero } from "@/components/masked-hero";

export default function HomePage() {
  return (
    <MaskedHero
      lines={["The", "Bear"]}
      image="/media/landing/image-1.jpg"
      label="The Bear"
    />
  );
}
