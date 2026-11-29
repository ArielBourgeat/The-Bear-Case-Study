"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { parse as parseFont } from "opentype.js";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

interface SignatureProps {
  /** Text to generate signature for */
  text?: string;
  /** Color of the signature path */
  color?: string;
  /** Font size of the signature */
  fontSize?: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Delay before animation starts in seconds */
  delay?: number;
  /** Additional CSS classes */
  className?: string;
  /** Only animate when in view */
  inView?: boolean;
  /** Only animate once */
  once?: boolean;
  /** Custom font URL to load */
  fontUrl?: string;
  /** Fires when the last stroke has finished drawing */
  onDone?: () => void;
}

async function readFont(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(response.statusText);
  return parseFont(await response.arrayBuffer());
}

export function Signature({
  text = "Signature",
  color = "currentColor",
  fontSize = 32,
  duration = 1.5,
  delay = 0,
  className,
  inView = false,
  once = true,
  fontUrl,
  onDone,
}: SignatureProps) {
  const [paths, setPaths] = useState<string[]>([]);
  const [view, setView] = useState({ x: 0, y: 0, w: 300, h: fontSize * 3 });
  const baseline = fontSize * 1.5;
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;
  const finished = useRef(false);
  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onDone?.();
  };

  useEffect(() => {
    let cancel = false;
    finished.current = false;

    async function load() {
      try {
        const fontPaths = fontUrl
          ? [fontUrl]
          : [asset("/LastoriaBoldRegular.otf"), "https://www.componentry.fun/LastoriaBoldRegular.otf"];

        let font;
        for (const path of fontPaths) {
          try {
            font = await readFont(path);
            break;
          } catch {
            // Try the next path.
          }
        }

        if (!font) throw new Error("Font could not be loaded from any path");

        let x = 0;
        const newPaths: string[] = [];
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;

        for (const char of text) {
          const glyph = font.charToGlyph(char);
          const path = glyph.getPath(x, baseline, fontSize);
          newPaths.push(path.toPathData(3));
          const bounds = path.getBoundingBox();
          if (Number.isFinite(bounds.x1)) {
            minX = Math.min(minX, bounds.x1);
            minY = Math.min(minY, bounds.y1);
            maxX = Math.max(maxX, bounds.x2);
            maxY = Math.max(maxY, bounds.y2);
          }
          const advanceWidth = glyph.advanceWidth ?? font.unitsPerEm;
          x += advanceWidth * (fontSize / font.unitsPerEm);
        }

        if (cancel) return;
        setPaths(newPaths);
        const pad = fontSize * 0.16;
        setView(
          Number.isFinite(minX)
            ? {
                x: minX - pad,
                y: minY - pad,
                w: Math.max(1, maxX - minX + pad * 2),
                h: Math.max(1, maxY - minY + pad * 2),
              }
            : { x: 0, y: 0, w: Math.max(1, x), h: fontSize * 3 },
        );
        if (!newPaths.length) finish();
      } catch (error) {
        console.error("Signature component font load error:", error);
        if (cancel) return;
        setPaths([]);
        setView({ x: 0, y: 0, w: text.length * fontSize * 0.6, h: fontSize * 3 });
        finish();
      }
    }

    load();
    return () => {
      cancel = true;
    };
  }, [text, fontSize, baseline, fontUrl]);

  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  return (
    <motion.svg
      key={paths.length}
      width={view.w}
      height={view.h}
      viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
      fill="none"
      className={cn("cast-sign", className)}
      initial="hidden"
      whileInView={inView ? "visible" : undefined}
      animate={inView ? undefined : "visible"}
      viewport={{ once, amount: 0.4 }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {paths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="white"
              strokeWidth={fontSize * 0.22}
              fill="none"
              variants={variants}
              transition={{
                pathLength: {
                  delay: delay + i * 0.2,
                  duration,
                  ease: "easeInOut",
                },
                opacity: {
                  delay: delay + i * 0.2 + 0.01,
                  duration: 0.01,
                },
              }}
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </mask>
      </defs>

      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={color}
          strokeWidth={2}
          fill="none"
          variants={variants}
          transition={{
            pathLength: {
              delay: delay + i * 0.2,
              duration,
              ease: "easeInOut",
            },
            opacity: {
              delay: delay + i * 0.2 + 0.01,
              duration: 0.01,
            },
          }}
              vectorEffect="non-scaling-stroke"
              strokeLinecap="butt"
              strokeLinejoin="round"
              onAnimationComplete={i === paths.length - 1 ? finish : undefined}
            />
          ))}

      <g mask={`url(#${maskId})`}>
        {paths.map((d, i) => (
          <path key={i} d={d} fill={color} />
        ))}
      </g>
    </motion.svg>
  );
}
