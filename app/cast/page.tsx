import { cast } from "@/data/content";
import { asset } from "@/lib/asset";
import { MaskedHero } from "@/components/masked-hero";
import { CastCaption } from "@/components/cast-caption";

export default function CastPage() {
  return (
    <>
      <MaskedHero
        lines={["Family"]}
        image="/media/cast/image-1.jpg"
        fit="contain"
        cue
        label="Family"
      />
      <section className="recipe">
        <img src={asset("/media/cast/image-10.jpg")} alt="Handwritten recipe for Family Meal Spaghetti" />
      </section>
      {cast.map((person) => (
        <article className="cast-banner" key={person.src}>
          <img src={asset(person.src)} alt={person.alt} />
          <CastCaption name={person.name} actor={person.actor} role={person.role} side={person.side} />
        </article>
      ))}
      <footer className="photo-footer">
        <img src={asset("/media/cast/image-26.jpg")} alt="The kitchen crew in black and white" />
        <p>The Bear</p>
      </footer>
    </>
  );
}
