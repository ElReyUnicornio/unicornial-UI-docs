import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Bars } from "flowbite-react-icons/outline";
import { Github } from "flowbite-react-icons/solid";
import { Alert, Button, Header, useMediaQuery, useTheme } from "unicornial-ui";
import Logo from "../assets/logo.svg";
import DarkModeButton from "../components/docs/darkModeButton";
import DocsSidebar from "../components/docs/docsSidebar";
import MobileMenu from "../components/docs/mobileMenu";
import Pager from "../components/docs/pager";
import SearchButton from "../components/docs/searchButton";
import SearchDialog from "../components/docs/searchDialog";
import TableOfContents from "../components/docs/tableOfContents";
import ComponentsIndex from "./docs/componentsIndex";
import useShortcut from "../hooks/useShortcut";
import { componentPages, movedComponents } from "../constants/componentDocs";
import { REPO } from "../constants/landing";
import { PlaygroundModeContext } from "../context/playgroundMode";
import Charts from "./docs/Charts";
import Installation from "./docs/Installation";
import Styling from "./docs/Styling";
import Theme from "./docs/Theme";
import UnicornialInputs from "./docs/UnicornialInputs";

const sections = [
  {
    id: "installation",
    label: "Installation",
    intro: "Add the package and wrap your app.",
  },
  {
    id: "theme",
    label: "Theme",
    intro: "One config for colors, dark mode, text and runtime values.",
  },
  {
    id: "styling",
    label: "Styling",
    intro: "Change how components look, one at a time or all at once.",
  },
  {
    id: "components",
    label: "All components",
    intro: "What each one is for.",
  },
  {
    id: "unicornial-inputs",
    label: "Unicornial inputs",
    intro: "Form fields that keep their own value and validate themselves.",
  },
  {
    id: "charts",
    label: "Charts",
    intro: "Not available yet.",
  },
];

/** Links to the previous showcase pages keep working. */
const moved: Record<string, string> = {
  buttons: "components/button",
  controls: "components/switch",
  feedback: "components/alert",
  overlays: "components/modal",
  navigation: "components/tabs",
  interaction: "components/gestures",
  forms: "unicornial-inputs",
};

export default function Docs() {
  const { currentColors, dark } = useTheme();
  const { section: sectionId, item } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const narrow = useMediaQuery("(max-width: 768px)");
  const wide = useMediaQuery("(min-width: 1440px)");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // set by the redirect below when the address doesn't exist
  const locationState = useLocation().state as { missing?: string } | null;
  const missing = locationState?.missing;
  useShortcut("k", () => setSearchOpen((open) => !open));

  const component =
    sectionId === "components" ? componentPages.find((page) => page.slug === item) : undefined;
  // "components/<slug>" is a component page; "components" alone is the overview
  const active = item && sectionId === "components" ? undefined : sections.find((section) => section.id === sectionId);

  const search = params.toString();

  // Keep the color mode in the URL, so a shared link opens the same view.
  const mode = dark.enabled ? "dark" : "light";
  useEffect(() => {
    if ((!active && !component) || params.get("mode") === mode) return;
    const next = new URLSearchParams(params);
    next.set("mode", mode);
    // keeps the #section, and the "missing page" notice, through this rewrite
    navigate({ search: `?${next}`, hash: window.location.hash }, { replace: true, state: locationState });
  }, [active, component, mode, params, navigate, locationState]);

  const title = component?.label ?? active?.label;
  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = `${title} · Unicornial UI`;
    return () => {
      document.title = previous;
    };
  }, [title]);

  if (!active && !component) {
    const target =
      sectionId === "components"
        ? (item && movedComponents[item] ? `components/${movedComponents[item]}` : "components")
        : (sectionId && moved[sectionId]) || "installation";
    // old links and bare /docs redirect quietly; anything else says so
    const known = !sectionId || sectionId in moved || (sectionId === "components" && Boolean(item && item in movedComponents));
    return (
      <Navigate
        to={{ pathname: `/docs/${target}`, search }}
        state={known ? undefined : { missing: `/docs/${[sectionId, item].filter(Boolean).join("/")}` }}
        replace
      />
    );
  }

  const activePath = component ? `components/${component.slug}` : active!.id;

  const page = component ? <component.Page />
    : active?.id === "installation" ? <Installation />
    : active?.id === "theme" ? <Theme />
    : active?.id === "styling" ? <Styling />
    : active?.id === "components" ? <ComponentsIndex />
    : active?.id === "unicornial-inputs" ? <UnicornialInputs look="glass" />
    : active?.id === "charts" ? <Charts />
    : null;

  return (
    <div
      className="docs h-screen flex flex-col"
      style={{
        // native scrollbars and controls follow the theme
        colorScheme: mode,
        backgroundColor: currentColors.background,
        color: currentColors.text,
      }}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-60 focus:rounded-lg focus:px-4 focus:py-2"
        style={{ background: "#7642ef", color: "#fff" }}
      >
        Skip to content
      </a>
      <Header
        themeVariant="glass"
        className="z-10 gap-2"
        // the glass look floats the header as a pill; here it sits flush with the top
        style={{
          top: 0,
          left: 0,
          width: "100%",
          borderRadius: 0,
          borderWidth: "0 0 1px",
          borderColor: currentColors.border,
          boxShadow: "none",
        }}
      >
        {narrow && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label="Open the documentation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Bars className="size-5" aria-hidden="true" />
          </Button>
        )}
        <Link to="/" aria-label="Back to the home page" className="flex items-center">
          <Header.Logo src={Logo} alt="" title={narrow ? "" : "Unicornial UI"} />
        </Link>
        <div className="ml-auto flex items-center gap-1">
          <SearchButton compact={narrow} onClick={() => setSearchOpen(true)} />
          <Header.NavButton
            href={REPO}
            aria-label="Unicornial UI on GitHub"
            title="GitHub"
            className="px-2.5 py-2"
          >
            <Github className="size-5" aria-hidden="true" />
          </Header.NavButton>
          <DarkModeButton themeVariant="glass" />
        </div>
      </Header>

      <div className="flex flex-1 min-h-0 pt-16">
        {!narrow && (
          <DocsSidebar activePath={activePath} search={search} onSearch={() => setSearchOpen(true)} />
        )}
        {narrow && menuOpen && (
          <MobileMenu activePath={activePath} search={search} onClose={() => setMenuOpen(false)} />
        )}

        <div
          // a new key starts every page at the top
          key={activePath}
          id="docs-scroll"
          // `relative` keeps absolutely positioned content, such as `sr-only` text, inside this
          // scroll area; without it that text stretches the whole document
          className="relative flex flex-1 min-w-0 items-start overflow-auto"
        >
          <main id="content" tabIndex={-1} className={`w-full min-w-0 mx-auto p-4 pb-16 sm:p-6 sm:pb-16 flex flex-col gap-5 ${component ? "max-w-7xl" : "max-w-5xl"}`}>
            <div>
              <h1 className="text-2xl font-bold">{title}</h1>
              <p className="mt-1 max-w-[70ch] text-sm opacity-70">{component?.description ?? active?.intro}</p>
            </div>

            {!wide && <TableOfContents key={activePath} folded />}

            {missing && (
              <Alert variant="warning" themeVariant="glass">
                There is no page at {missing}. This is {title}; press Ctrl K or ⌘ K to search.
              </Alert>
            )}

            <PlaygroundModeContext
              value={component ? { role: "host", src: `/preview/${component.slug}` } : { role: "inline" }}
            >
              {page}
            </PlaygroundModeContext>

            <Pager activePath={activePath} search={search} />
          </main>
          {wide && (
            <aside className="sticky top-0 max-h-full w-56 shrink-0 self-start overflow-y-auto py-6 pr-4">
              <TableOfContents key={activePath} />
            </aside>
          )}
        </div>
      </div>

      {searchOpen && <SearchDialog search={search} onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
