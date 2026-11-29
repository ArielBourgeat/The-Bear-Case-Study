"use client";

import { useId, type ReactNode } from "react";
import { asset } from "@/lib/asset";

type MaskedHeroProps = {
  lines: string[];
  image: string;
  cue?: boolean;
  tall?: boolean;
  fit?: "cover" | "contain";
  label: string;
  children?: ReactNode;
};

export function MaskedHero({
  lines,
  image,
  cue = false,
  tall = false,
  fit = "cover",
  label,
  children,
}: MaskedHeroProps) {
  const rawId = useId().replace(/:/g, "");
  const maskId = `mask-${rawId}`;
  const longest = Math.max(...lines.map((line) => line.length));
  const height = tall ? 1100 : 900;
  const requested = tall ? 390 : fit === "contain" ? 280 : lines.length > 1 ? 320 : 300;
  const fontSize = Math.min(requested, Math.floor(1360 / (longest * 0.78)));
  const lineHeight = fontSize * (tall ? 1.02 : 0.9);
  const block = lineHeight * lines.length;
  const start = (height - block) / 2 + fontSize * 0.76;
  const glyphTop = start - fontSize * 1.14;
  const glyphBottom = start + (lines.length - 1) * lineHeight + fontSize * 0.42;
  const imageW = 1400;
  const imageH = Math.max(Math.round(glyphBottom - glyphTop), Math.round(fontSize * 1.05));
  const imageX = (1440 - imageW) / 2;
  const imageY = Math.round((glyphTop + glyphBottom) / 2 - imageH / 2);

  return (
    <section className={`hero ${tall ? "is-tall" : ""}`}>
      <h1 className="sr-only">{label}</h1>
      <svg className="hero-svg" viewBox={`0 0 1440 ${height}`} aria-hidden="true">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height={height}>
            <rect width="1440" height={height} fill="black" />
            {lines.map((line, index) => (
              <text
                key={line}
                x="720"
                y={start + index * lineHeight}
                fill="white"
                textAnchor="middle"
                fontSize={fontSize}
                style={{ fontFamily: "var(--font-display), Impact, sans-serif" }}
              >
                {line.toUpperCase()}
              </text>
            ))}
          </mask>
        </defs>
        <image
          href={asset(image)}
          x={imageX}
          y={imageY}
          width={imageW}
          height={imageH}
          preserveAspectRatio={fit === "contain" ? "xMidYMid meet" : "xMidYMid slice"}
          mask={`url(#${maskId})`}
        />
      </svg>
      {cue ? <p className="scroll-cue">Scroll Down.</p> : null}
      {children}
    </section>
  );
}
