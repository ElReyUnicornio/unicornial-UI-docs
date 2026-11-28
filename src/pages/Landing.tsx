import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTheme } from "unicornial-ui";
import Cta from "../components/landing/cta";
import Hero from "../components/landing/hero";
import Looks from "../components/landing/looks";
import Nav from "../components/landing/nav";
import Overlays from "../components/landing/overlays";
import Playground from "../components/landing/playground";
import SiteFooter from "../components/landing/siteFooter";
import Stats from "../components/landing/stats";
import { ACCENT } from "../constants/landing";
import { palette } from "../utils/palette";

export function Landing() {
  const { dark, setDarkMode } = useTheme();
  const p = { ...palette(dark.enabled), setDark: setDarkMode };
  const { hash } = useLocation();
  // the sections don't exist yet when the browser handles a /#section URL
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <div
      className="landing relative min-h-screen overflow-x-hidden"
      style={{
        fontFamily: "Inter, system-ui, sans-serif",
        color: p.ink,
        backgroundColor: p.page,
        backgroundImage: p.pageImage,
      }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2"
        style={{ background: ACCENT, color: "#fff" }}
      >
        Skip to content
      </a>
      <Nav p={p} setDark={setDarkMode} />
      <main id="main">
        <Hero p={p} />
        <Stats p={p} />
        <Playground p={p} setDark={setDarkMode} />
        <Overlays p={p} />
        <Looks p={p} />
        <Cta p={p} />
      </main>
      <SiteFooter />
    </div>
  );
}
