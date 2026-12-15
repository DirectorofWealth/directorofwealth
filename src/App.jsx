import { useCallback, useEffect, useState } from "react";
import { SECTION_IDS } from "./data/site";
import { useActiveSection } from "./hooks/useActiveSection";
import { useReveal } from "./hooks/useReveal";
import { useTheme } from "./hooks/useTheme";
import { scrollToSection } from "./lib/scroll";
import About from "./components/About";
import CommandPalette from "./components/CommandPalette";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Slideshow from "./components/Slideshow";
import ScrollProgress from "./components/ScrollProgress";
import Stack from "./components/Stack";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useReveal();

  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!hash || !document.getElementById(hash)) return undefined;

    // Land on the section once layout exists, then correct after web fonts
    // load so the target stays aligned with the fixed navbar.
    const frame = window.requestAnimationFrame(() =>
      scrollToSection(hash, { smooth: false }),
    );
    const retry = window.setTimeout(
      () => scrollToSection(hash, { smooth: false }),
      400,
    );

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retry);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === "/" && !isTyping) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gold-ink"
      >
        Skip to content
      </a>

      <ScrollProgress />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={openPalette}
      />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Slideshow />
        <About />
        <Stack />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />

      {paletteOpen && <CommandPalette onClose={closePalette} />}
    </div>
  );
}
