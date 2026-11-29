"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { HeatmapLogo } from "@/components/ui/heatmap-logo";
import { asset } from "@/lib/asset";

const ReadyContext = createContext(false);

export function usePageReady() {
  return useContext(ReadyContext);
}

let introduced = false;

function whenSettled(img: HTMLImageElement) {
  if (img.complete) return img.decode?.().catch(() => undefined) ?? Promise.resolve();
  return new Promise<void>((resolve) => {
    const done = () => resolve();
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });
}

function whenSvg(image: SVGImageElement) {
  const href = image.getAttribute("href") || image.getAttribute("xlink:href");
  if (!href) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const probe = new Image();
    probe.onload = () => resolve();
    probe.onerror = () => resolve();
    probe.src = href;
  });
}

function waitForPageImages() {
  const seen = new Set<Element>();
  const tasks: Promise<void>[] = [];
  const scan = () => {
    document.querySelectorAll("main img, main image").forEach((node) => {
      if (seen.has(node)) return;
      seen.add(node);
      if (node instanceof HTMLImageElement) tasks.push(whenSettled(node));
      else tasks.push(whenSvg(node as SVGImageElement));
    });
  };
  scan();
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scan();
        Promise.all(tasks).then(() => {
          scan();
          Promise.all(tasks).then(() => resolve());
        });
      });
    });
  });
}

export function Loader({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [gone, setGone] = useState(false);
  const job = useRef(0);
  const startedAt = useRef(0);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor?.href) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      if (url.pathname === "/" && introduced) return;
      startedAt.current = performance.now();
      job.current += 1;
      setReady(false);
      setGone(false);
      document.body.classList.remove("is-ready");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const id = ++job.current;

    if (pathname === "/" && introduced) {
      setReady(true);
      setGone(true);
      document.body.classList.add("is-ready");
      return;
    }

    setReady(false);
    setGone(false);
    document.body.classList.remove("is-ready");
    const started = startedAt.current || performance.now();
    startedAt.current = 0;

    let cancel = false;
    const wait = async () => {
      const elapsed = () => performance.now() - started;
      const hold = new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, 5000 - elapsed())));
      await Promise.all([waitForPageImages(), document.fonts?.ready ?? Promise.resolve(), hold]);
      await waitForPageImages();
      if (cancel || job.current !== id) return;
      introduced = true;
      setReady(true);
      document.body.classList.add("is-ready");
    };

    wait();
    return () => {
      cancel = true;
    };
  }, [pathname]);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setGone(true), 700);
    return () => window.clearTimeout(timer);
  }, [ready]);

  return (
    <ReadyContext.Provider value={ready}>
      {children}
      {gone ? null : (
        <div className={`loader ${ready ? "is-done" : ""}`} role="status" aria-live="polite">
          <p className="sr-only">{ready ? "Loaded" : "Loading"}</p>
          <HeatmapLogo image={asset("/logo.png?heat=1")} background="#000000" glow={0.45} />
        </div>
      )}
    </ReadyContext.Provider>
  );
}
