"use client";

import { useEffect } from "react";
import { asset } from "@/lib/asset";

export type LightItem = {
  src: string;
  title: string;
  caption?: string;
};

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (event.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, items.length, onClose, onIndex]);

  if (index === null) return null;
  const item = items[index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title}>
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close">
        <span />
      </button>
      {items.length > 1 ? (
        <button
          type="button"
          className="lightbox-arrow prev"
          aria-label="Previous image"
          onClick={() => onIndex((index - 1 + items.length) % items.length)}
        >
          <span />
        </button>
      ) : null}
      <figure>
        <img src={asset(item.src)} alt={item.title} />
        <figcaption>{item.caption ?? item.title}</figcaption>
        {items.length > 1 ? (
          <p className="lightbox-count">
            {index + 1} / {items.length}
          </p>
        ) : null}
      </figure>
      {items.length > 1 ? (
        <button
          type="button"
          className="lightbox-arrow next"
          aria-label="Next image"
          onClick={() => onIndex((index + 1) % items.length)}
        >
          <span />
        </button>
      ) : null}
    </div>
  );
}
