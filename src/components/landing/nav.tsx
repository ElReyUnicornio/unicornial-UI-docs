import { Github } from "flowbite-react-icons/solid";
import { Link } from "react-router-dom";
import { Header } from "unicornial-ui";
import Logo from "../../assets/logo.svg";
import { ACCENT, REPO } from "../../constants/landing";
import type { Palette } from "../../types/palette";
import ThemeToggle from "../atoms/themeToggle";

export default function Nav({ p, setDark }: { p: Palette; setDark: (v: boolean) => void }) {
  // the landing draws its own focus outline (index.css), so drop the library's ring
  const noRing = "focus-visible:ring-0 focus-visible:ring-offset-0";
  return (
    <Header
      themeVariant="glass"
      className="z-10 justify-between gap-2 pl-3 pr-2 sm:pl-4 sm:pr-2 md:pl-6"
      // same edges as .wrap; the glass look positions the bar itself, so override left and width
      style={{ left: "max(24px, 50% - 600px)", width: "min(1200px, 100% - 48px)" }}
    >
      {/* Header.Logo only takes classes for the image, so the title is sized from here */}
      <a
        href="#top"
        className="flex min-w-0 no-underline [&_span]:tracking-tight sm:[&_span]:text-xl max-[359px]:[&_span]:sr-only"
        style={{ color: p.ink }}
      >
        <Header.Logo src={Logo} alt="" title="Unicornial UI" style={{ height: 40 }} />
      </a>
      <nav aria-label="Main" className="flex items-center gap-1">
        <Header.NavButton
          as={Link}
          to="/docs"
          className={noRing}
          style={{
            height: 44,
            padding: "0 18px",
            borderRadius: 999,
            background: ACCENT,
            color: "#fff",
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          Docs
        </Header.NavButton>
        <Header.NavButton
          href={REPO}
          aria-label="Unicornial UI on GitHub"
          className={`max-sm:hidden ${noRing}`}
          style={{ width: 44, height: 44, padding: 0, color: p.ink }}
        >
          <Github width={20} height={20} aria-hidden="true" />
        </Header.NavButton>
        <ThemeToggle p={p} setDark={setDark} />
      </nav>
    </Header>
  );
}
