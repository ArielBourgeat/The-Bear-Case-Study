"use client";

import { useEffect, useMemo, useState } from "react";
import media from "@/data/media.json";
import { extraTitles, photoCaptions, sceneTitles, seasons } from "@/data/content";
import { MaskedHero } from "@/components/masked-hero";
import { Lightbox, type LightItem } from "@/components/lightbox";
import { asset } from "@/lib/asset";

type MediaFile = { title: string; folder: string; src: string };

const files = media as MediaFile[];
const bts = files.filter((file) => file.folder === "Gallery/BTS");

function captionFor(title: string) {
  return photoCaptions[title] ?? title;
}

function pick(titles: string[]): LightItem[] {
  return titles
    .map((title) => bts.find((file) => file.title === title))
    .filter((file): file is MediaFile => Boolean(file))
    .map((file) => ({ src: file.src, title: captionFor(file.title), caption: captionFor(file.title) }));
}

export default function GalleryPage() {
  const [active, setActive] = useState("galleries");
  const [videoTab, setVideoTab] = useState<"extras" | "scenes">("extras");
  const [open, setOpen] = useState<{ items: LightItem[]; index: number } | null>(null);

  const extras = useMemo(() => pick(extraTitles), []);
  const scenes = useMemo(() => pick(sceneTitles), []);
  const btsItems = useMemo<LightItem[]>(
    () => bts.map((file) => ({ src: file.src, title: captionFor(file.title), caption: captionFor(file.title) })),
    [],
  );

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView();
  }, []);

  useEffect(() => {
    const ids = ["galleries", "behind-the-scenes", "videos"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const videoItems = videoTab === "extras" ? extras : scenes;

  return (
    <>
      <MaskedHero
        lines={["Galleries", "& Videos"]}
        image="/media/gallery/landing/lnading-gallery.jpg"
        cue
        label="Galleries and videos"
      />
      <nav className="tabs" aria-label="Gallery sections">
        <a className={active === "galleries" ? "is-active" : ""} href="#galleries" onClick={(event) => { event.preventDefault(); jump("galleries"); }}>
          Galleries
        </a>
        <a className={active === "behind-the-scenes" ? "is-active" : ""} href="#behind-the-scenes" onClick={(event) => { event.preventDefault(); jump("behind-the-scenes"); }}>
          Behind the Scenes
        </a>
        <a className={active === "videos" ? "is-active" : ""} href="#videos" onClick={(event) => { event.preventDefault(); jump("videos"); }}>
          Videos
        </a>
      </nav>

      <section id="galleries">
        <h2 className="section-label">Galleries</h2>
        <div className="season-grid">
          {seasons.map((season) => (
            <button
              type="button"
              className="season-card"
              key={season.id}
              onClick={() =>
                setOpen({
                  items: [{ src: season.image, title: season.title, caption: `${season.title}. ${season.meta}` }],
                  index: 0,
                })
              }
            >
              <img src={asset(season.image)} alt={season.alt} />
              <h3>{season.title}</h3>
              <p>{season.meta}</p>
            </button>
          ))}
        </div>
      </section>

      <div className="rule" />

      <section id="behind-the-scenes">
        <h2 className="section-label">Behind the Scenes</h2>
        <div className="bts-grid">
          {btsItems.map((item, index) => (
            <button
              type="button"
              className="bts-card"
              key={item.src}
              onClick={() => setOpen({ items: btsItems, index })}
            >
              <img src={asset(item.src)} alt="" />
              <span className="card-title">{item.title}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="rule" />

      <section id="videos">
        <h2 className="section-label">Video extras</h2>
        <div className="subtabs" role="tablist" aria-label="Video extras">
          <button type="button" role="tab" aria-selected={videoTab === "extras"} className={videoTab === "extras" ? "is-active" : ""} onClick={() => setVideoTab("extras")}>
            Extras
          </button>
          <button type="button" role="tab" aria-selected={videoTab === "scenes"} className={videoTab === "scenes" ? "is-active" : ""} onClick={() => setVideoTab("scenes")}>
            Scenes
          </button>
        </div>
        <div className="video-grid">
          {videoItems.map((item, index) => (
            <button
              type="button"
              className="video-card"
              key={item.src}
              onClick={() => setOpen({ items: videoItems, index })}
            >
              <img src={asset(item.src)} alt="" />
              <span className="play" aria-hidden="true" />
              <span className="card-title">{item.title}</span>
            </button>
          ))}
        </div>
      </section>

      <footer className="fx-foot">
        <img src={asset("/media/fx-hulu-credits/fx-the-bear.png")} alt="FX, The Bear" />
        <a href="https://www.fxnetworks.com/shows/the-bear" target="_blank" rel="noreferrer">
          fxnetworks.com/shows/the-bear
        </a>
      </footer>

      <Lightbox
        items={open?.items ?? []}
        index={open?.index ?? null}
        onClose={() => setOpen(null)}
        onIndex={(index) => setOpen((current) => (current ? { ...current, index } : current))}
      />
    </>
  );
}
