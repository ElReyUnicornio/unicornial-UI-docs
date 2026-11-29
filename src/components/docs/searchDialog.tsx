import { Search } from "flowbite-react-icons/outline";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "unicornial-ui";
import { searchIndex } from "../../constants/searchIndex";
import { searchDocs } from "../../utils/searchDocs";
import SearchResult from "./searchResult";

type SearchDialogProps = {
  /** Query string that the destination keeps (mode). */
  search: string;
  onClose: () => void;
};

/** Command palette over the blurred page. A native modal gives focus handling and Esc. */
export default function SearchDialog({ search, onClose }: SearchDialogProps) {
  const { currentColors, dark } = useTheme();
  const navigate = useNavigate();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const results = searchDocs(searchIndex, query);
  const optionId = (index: number) => `${listId}-${index}`;

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    input.current?.focus();
  }, []);

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId, query]);

  const open = (index: number) => {
    const entry = results[index];
    if (!entry) return;
    dialog.current?.close();
    navigate({ pathname: `/docs/${entry.path}`, search });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      if (results.length) setActive((active + step + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      open(active);
    }
  };

  // `closedby="any"` closes on outside clicks; this covers browsers without it
  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    if ("closedBy" in HTMLDialogElement.prototype || event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    const inside =
      event.clientX >= box.left && event.clientX <= box.right &&
      event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) event.currentTarget.close();
  };

  return (
    <dialog
      ref={dialog}
      {...{ closedby: "any" }}
      aria-label="Search the docs"
      className="search-dialog"
      onClose={onClose}
      onClick={onClick}
      style={{
        colorScheme: dark.enabled ? "dark" : "light",
        backgroundColor: currentColors.background,
        color: currentColors.text,
        borderColor: currentColors.border,
      }}
    >
      <div className="flex items-center gap-3 border-b px-4" style={{ borderColor: currentColors.border }}>
        <Search className="size-5 shrink-0 opacity-70" aria-hidden="true" />
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-label="Search the docs"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={results.length ? optionId(active) : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder="Search components and guides"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none"
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close search"
          className="shrink-0 cursor-pointer rounded-md border px-2 py-1 text-xs font-medium focus-visible:outline-2 focus-visible:outline-violet-500"
          style={{ borderColor: currentColors.border, backgroundColor: "transparent", color: currentColors.text }}
        >
          Esc
        </button>
      </div>
      <ul id={listId} role="listbox" aria-label="Results" className="min-h-0 flex-1 overflow-y-auto p-2">
        {results.map((entry, index) => (
          <SearchResult
            key={entry.path}
            id={optionId(index)}
            entry={entry}
            active={index === active}
            onPick={() => open(index)}
            onHover={() => setActive(index)}
          />
        ))}
      </ul>
      <p role="status" className={results.length ? "sr-only" : "px-4 pb-6 pt-2 text-sm"}>
        {results.length
          ? `${results.length} results`
          : `No pages match "${query}". Try a component or function name, like Modal or showToast.`}
      </p>
    </dialog>
  );
}
