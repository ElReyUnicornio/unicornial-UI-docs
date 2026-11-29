import type { SearchEntry } from "../../types/search";

type SearchResultProps = {
  id: string;
  entry: SearchEntry;
  active: boolean;
  onPick: () => void;
  onHover: () => void;
};

export default function SearchResult({ id, entry, active, onPick, onHover }: SearchResultProps) {
  return (
    // the keyboard is handled by the combobox, which points here with aria-activedescendant
    <li
      id={id}
      role="option"
      aria-selected={active}
      onClick={onPick}
      onMouseMove={onHover}
      className="flex cursor-pointer items-baseline justify-between gap-4 rounded-lg px-3 py-2.5"
      style={{
        backgroundColor: active ? "color-mix(in srgb, var(--theme-primary) 16%, transparent)" : undefined,
      }}
    >
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold">{entry.label}</span>
        <span className="block truncate text-sm opacity-75">{entry.description}</span>
      </span>
      <span className="shrink-0 text-xs opacity-75">{entry.section}</span>
    </li>
  );
}
