"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Container from "./Container";

const links = [
  { href: "#specialitet", label: "Specialitet" },
  { href: "#projekt", label: "Projekt" },
  { href: "#workflow", label: "Arbetssätt" },
  { href: "#about", label: "Om mig" },
  { href: "#contact", label: "Kontakta mig" },
];

export default function Nav() {
  /**
   * Stable state: "top" shows navbar, "scrolled" shows sidebar.
   * We switch based on an IntersectionObserver sentinel + hysteresis.
   */
  const sentinelRef = useRef(null);
  const [mode, setMode] = useState("top"); // "top" | "scrolled"

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    // Hysteresis: we create a "band" so it won't flicker around threshold.
    // rootMargin moves the effective viewport bounds.
    // When sentinel leaves viewport (with margin), we switch to "scrolled".
    const obs = new IntersectionObserver(
      ([entry]) => {
        // entry.isIntersecting === true means sentinel is within the shifted viewport.
        // With negative top margin, it becomes "not intersecting" earlier (after you scroll a bit).
        if (entry.isIntersecting) {
          // Back to top mode
          setMode((m) => (m === "top" ? m : "top"));
        } else {
          // Scrolled mode
          setMode((m) => (m === "scrolled" ? m : "scrolled"));
        }
      },
      {
        root: null,
        // When sentinel is 96px above viewport, switch to scrolled mode
        rootMargin: "0px 0px -96px 0px",
        threshold: 0,
      }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const showSidebar = mode === "scrolled";

  // Smooth crossfade timings
  const NAV_FADE_MS = 260;
  const SIDE_FADE_MS = 260;

  return (
    <>
      {/* Sentinel area - needs some height to be observable */}
      <div ref={sentinelRef} aria-hidden className="h-1 w-full" />

      {/* NAVBAR (always mounted) */}
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-bg0/80 backdrop-blur"
        style={{
          opacity: showSidebar ? 0 : 1,
          transform: showSidebar
            ? "translate3d(0,-100%,0)"
            : "translate3d(0,0,0)",
          transition: `opacity ${NAV_FADE_MS}ms ease, transform ${NAV_FADE_MS}ms ease`,
          willChange: "opacity, transform",
          pointerEvents: showSidebar ? "none" : "auto",
        }}
      >
        <Container>
          <div className="flex h-14 sm:h-16 items-center justify-between">
            <a
              href="#"
              className="group relative text-base sm:text-lg md:text-xl font-semibold tracking-tight transition-all duration-300 hover:text-gold whitespace-nowrap"
            >
              Jonathan Molnå<span className="text-gold">.</span>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-gold to-transparent transition-all duration-300 group-hover:w-full" />
            </a>

            <nav
              className="hidden items-center gap-6 lg:gap-8 md:flex"
              aria-label="Huvudnavigering"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="group relative text-base lg:text-lg tracking-wide text-fg1 transition-all duration-300 hover:text-gold"
                >
                  {l.label}
                  <span
                    className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-gold to-transparent transition-all duration-300 group-hover:w-full"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="/cv.pdf"
                className="inline-flex items-center justify-center rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition border border-white/12 bg-transparent text-fg0 hover:border-gold/40 hover:text-gold"
              >
                <span className="hidden sm:inline">CV</span>
                <span className="sm:hidden">CV</span>
              </a>
            </div>
          </div>
        </Container>
      </header>

      {/* SIDEBAR (always mounted for smooth fade; pointer events toggled) */}
      <nav
        className="fixed right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2 sm:gap-3"
        style={{
          opacity: showSidebar ? 1 : 0,
          transform: showSidebar
            ? "translate3d(0,-50%,0)"
            : "translate3d(0,-50%,0)", // keep stable
          transition: `opacity ${SIDE_FADE_MS}ms ease`,
          willChange: "opacity",
          pointerEvents: showSidebar ? "auto" : "none",
        }}
        aria-label="Sidnavigering"
        aria-hidden={!showSidebar}
      >
        <div className="rounded-full border border-white/10 bg-bg1/80 backdrop-blur p-2 sm:p-3 md:p-4 shadow-lg">
          <div className="flex flex-col gap-2 sm:gap-3">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold/20 bg-gradient-to-br from-bg1 to-bg0 text-xs sm:text-sm font-semibold text-gold transition-all duration-300 hover:border-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:scale-110 active:scale-95"
              title="Back to top"
            >
              <span>↑</span>
              <div className="absolute right-full mr-2 sm:mr-3 whitespace-nowrap rounded-lg bg-bg1 px-2 sm:px-3 py-1.5 sm:py-2 text-xs text-fg0 border border-white/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none hidden sm:block">
                Top
              </div>
            </a>

            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold/20 bg-gradient-to-br from-bg1 to-bg0 text-xs sm:text-sm font-semibold text-fg1 transition-all duration-300 hover:border-gold hover:text-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:scale-110 active:scale-95"
                title={l.label}
              >
                <span>{l.label.charAt(0).toUpperCase()}</span>
                <div className="absolute right-full mr-2 sm:mr-3 whitespace-nowrap rounded-lg bg-bg1 px-2 sm:px-3 py-1.5 sm:py-2 text-xs text-fg0 border border-white/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none hidden sm:block">
                  {l.label}
                </div>
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
