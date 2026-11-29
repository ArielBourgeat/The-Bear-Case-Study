import type { Metadata } from "next";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Credits — The Bear",
};

export default function CreditsPage() {
  return (
    <article className="credits">
      <header className="credits-hero">
        <p>The Bear</p>
        <div className="credits-title">
          <img className="credits-logo" src={asset("/media/landing/bear-mark.png")} alt="" />
          <h1>Credits</h1>
        </div>
      </header>
      <div className="credits-body">
        <section>
          <h2>This website</h2>
          <p>Designed and developed by Ariel Bourgeat.</p>
          <p>An unofficial design study of the series. It is not affiliated with FX, Hulu, Disney, or the production.</p>
        </section>
        <section>
          <h2>The series</h2>
          <p>The Bear. Created by Christopher Storer.</p>
          <p>A production of FX. Watch the series on Hulu and Disney+.</p>
        </section>
        <section>
          <h2>Music</h2>
          <p>Season song lists follow the public music pages published by FX.</p>
          <p>The Season 5 score is by Christian Lundberg. Hans Zimmer produced that score.</p>
          <p>Song titles and artist names are listed here. The audio itself is not included.</p>
        </section>
        <section>
          <h2>Pictures and marks</h2>
          <p>Photographs, the FX mark, the Hulu mark, and the Disney+ mark belong to their owners.</p>
          <p>They are used here only to study the design of the site.</p>
        </section>
        <section>
          <h2>Type</h2>
          <p>Archivo Black, Libre Franklin, Caveat, and Konkhmer Sleokchher.</p>
        </section>
      </div>
    </article>
  );
}
