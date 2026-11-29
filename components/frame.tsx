"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { links } from "@/data/content";
import { Loader } from "@/components/loader";
import { asset } from "@/lib/asset";

gsap.registerPlugin(ScrollTrigger);

type MenuApi = { open: boolean; toggle: () => void; close: () => void };
const MenuContext = createContext<MenuApi>({ open: false, toggle: () => {}, close: () => {} });

export function useMenu() {
  return useContext(MenuContext);
}

export function Frame({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((value) => !value), []);
  const home = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const blockImageDrag = (event: DragEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target instanceof HTMLImageElement || target instanceof SVGImageElement || target.closest("img, image")) {
        event.preventDefault();
      }
    };
    document.addEventListener("dragstart", blockImageDrag, true);
    return () => document.removeEventListener("dragstart", blockImageDrag, true);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 400);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <MenuContext.Provider value={{ open, toggle, close }}>
      <Loader>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className={`site-header ${home ? "is-home" : ""}`}>
        {home ? (
          <span />
        ) : (
          <Link href="/" className="wordmark">
            The Bear
          </Link>
        )}
        <button type="button" className="menu-button" onClick={toggle} aria-expanded={open} aria-controls="site-menu">
          Menu
        </button>
      </header>
      <main id="content">{children}</main>
      <div className={`menu ${open ? "is-open" : ""}`} id="site-menu">
        <button type="button" className="menu-backdrop" aria-label="Close menu" onClick={close} tabIndex={open ? 0 : -1} />
        <aside className="menu-panel" role="dialog" aria-modal="true" aria-label="Site menu" inert={!open}>
          <div className="menu-top">
            <p className="menu-brand">The Bear</p>
            <button type="button" className="close-button" onClick={close} aria-label="Close menu">
              <span />
            </button>
          </div>
          <nav className="menu-links">
            {links.map((link, index) => (
              <Link key={link.href} href={link.href} style={{ "--i": index } as CSSProperties} onClick={close}>
                {link.label}
              </Link>
            ))}
          </nav>
          <img className="menu-fx" src={asset("/media/fx-hulu-credits/fx-the-bear.png")} alt="FX, The Bear" />
        </aside>
      </div>
      </Loader>
    </MenuContext.Provider>
  );
}
