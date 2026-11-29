import { useEffect, useRef } from "react";
import { useTheme } from "unicornial-ui";
import { docsNav } from "../../constants/docsNav";
import NavItem from "./navItem";

type DocsNavProps = {
  activePath: string;
  /** Query string that every link keeps (look, mode). */
  search: string;
  onNavigate?: () => void;
};

/** The docs pages, grouped in sections. */
export default function DocsNav({ activePath, search, onNavigate }: DocsNavProps) {
  const { currentColors } = useTheme();
  const nav = useRef<HTMLElement>(null);

  // a deep link can point far down the list: center it, without moving anything but the list
  useEffect(() => {
    const current = nav.current?.querySelector("[aria-current=page]");
    let list = nav.current?.parentElement;
    while (list && list.scrollHeight <= list.clientHeight) list = list.parentElement;
    if (!current || !list) return;
    const item = current.getBoundingClientRect();
    const box = list.getBoundingClientRect();
    if (item.top < box.top + 40 || item.bottom > box.bottom - 56)
      list.scrollTop += item.top - box.top - box.height / 2;
  }, [activePath]);

  return (
    <nav ref={nav} aria-label="Documentation" className="flex flex-col gap-6 px-3 pt-4 pb-14">
      {docsNav.map((section) => (
        <div key={section.title} data-section={section.title} className="flex flex-col gap-2">
          <h2
            id={`nav-${section.title}`}
            className="px-2 text-xs font-semibold uppercase tracking-wider"
            style={{ color: currentColors.text, opacity: 0.65 }}
          >
            {section.title}
          </h2>
          <ul aria-labelledby={`nav-${section.title}`} className="flex flex-col">
            {section.pages.map((page) => (
              <li key={page.path}>
                <NavItem
                  to={{ pathname: `/docs/${page.path}`, search }}
                  active={page.path === activePath}
                  badge={page.badge}
                  onClick={onNavigate}
                >
                  {page.label}
                </NavItem>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
