import { useEffect, useState, type MouseEvent } from "react";
import { useTheme } from "unicornial-ui";

type Heading = { id: string; text: string; level: number };

type TableOfContentsProps = {
  /** Folded in a disclosure, for screens without room for a side column. */
  folded?: boolean;
};

/** The headings marked with `data-toc`, with the one being read highlighted. */
export default function TableOfContents({ folded = false }: TableOfContentsProps) {
  const { currentColors } = useTheme();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [current, setCurrent] = useState<string>();

  // remounted for every page (see the `key` where it is used)
  useEffect(() => {
    let stop = () => {};
    // on the next frame, when the page has been laid out
    const frame = requestAnimationFrame(() => {
      const elements = [...document.querySelectorAll<HTMLElement>("main [data-toc]")];
      setHeadings(
        elements.map((element) => ({
          id: element.id,
          text: element.textContent ?? "",
          level: Number(element.dataset.toc),
        })),
      );
      const scroller = document.getElementById("docs-scroll");
      // the section being read is the last heading that passed the top quarter
      const update = () => {
        const line = (scroller?.getBoundingClientRect().top ?? 0) + 160;
        const passed = elements.filter((element) => element.getBoundingClientRect().top <= line);
        setCurrent((passed.at(-1) ?? elements[0])?.id);
      };
      const observer = new IntersectionObserver(update, { root: scroller, rootMargin: "0px 0px -75% 0px" });
      elements.forEach((element) => observer.observe(element));
      scroller?.addEventListener("scrollend", update);
      update();
      // a shared link to a section: the browser looked for it before the page existed
      elements.find((element) => `#${element.id}` === window.location.hash)?.scrollIntoView();
      stop = () => {
        observer.disconnect();
        scroller?.removeEventListener("scrollend", update);
      };
    });
    return () => {
      cancelAnimationFrame(frame);
      stop();
    };
  }, []);

  const go = (event: MouseEvent, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView();
    target.focus({ preventScroll: true });
    window.history.replaceState(window.history.state, "", `#${id}`);
    setCurrent(id);
  };

  if (headings.length < 2) return null;

  const list = (
    <ul className="flex flex-col">
      {headings.map((heading) => {
        const active = heading.id === current;
        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={(event) => go(event, heading.id)}
              aria-current={active ? "true" : undefined}
              className={`block rounded-md py-1 pr-2 text-sm leading-5 hover:bg-hover focus-visible:outline-2 focus-visible:outline-violet-500 ${heading.level > 2 ? "pl-5" : "pl-2"} ${active ? "font-semibold" : "opacity-75"}`}
              style={{
                color: currentColors.text,
                backgroundColor: active ? "color-mix(in srgb, var(--theme-primary) 14%, transparent)" : undefined,
              }}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return folded ? (
    <details className="rounded-lg border border-border px-3 py-2">
      <summary className="cursor-pointer text-sm font-semibold">On this page</summary>
      <nav aria-label="On this page" className="mt-2">
        {list}
      </nav>
    </details>
  ) : (
    <nav aria-label="On this page" className="flex flex-col gap-2">
      <p className="px-2 text-sm font-semibold">On this page</p>
      {list}
    </nav>
  );
}
