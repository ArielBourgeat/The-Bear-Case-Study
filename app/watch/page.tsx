"use client";

import { useRef, type ReactNode } from "react";
import { MaskedHero } from "@/components/masked-hero";
import { asset } from "@/lib/asset";

function MagneticLink({
  href,
  className,
  children,
  label,
}: {
  href: string;
  className: string;
  children: ReactNode;
  label: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      onMouseMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - box.left - box.width / 2) * 0.28;
        const y = (event.clientY - box.top - box.height / 2) * 0.28;
        event.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "";
      }}
    >
      {children}
    </a>
  );
}

export default function WatchPage() {
  return (
    <MaskedHero
      lines={["Watch", "Now"]}
      image="/media/watch-now/landing-watch-now.jpg"
      tall
      label="Watch Now"
    >
      <div className="watch-bar">
        <div className="watch-lead">
          <strong>Full seasons —</strong>
          <img className="hulu-word" src={asset("/media/fx-hulu-credits/watch-on-hulu.png")} alt="Watch on Hulu" />
        </div>
        <div className="watch-actions">
          <MagneticLink href="https://www.hulu.com/series/the-bear" className="hulu-button" label="Watch The Bear on Hulu">
            <img src={asset("/media/fx-hulu-credits/watch-on-hulu-black.png")} alt="" />
          </MagneticLink>
          <MagneticLink href="https://www.disneyplus.com/" className="disney-link" label="Disney Plus">
            <img src={asset("/media/fx-hulu-credits/disneyplus.png")} alt="Disney+" />
          </MagneticLink>
        </div>
      </div>
    </MaskedHero>
  );
}
