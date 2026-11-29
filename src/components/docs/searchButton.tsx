import { Search } from "flowbite-react-icons/outline";
import { useTheme } from "unicornial-ui";

type SearchButtonProps = {
  /** Only the icon, for narrow screens. */
  compact: boolean;
  onClick: () => void;
};

export default function SearchButton({ compact, onClick }: SearchButtonProps) {
  const { currentColors } = useTheme();
  const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘ K" : "Ctrl K";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Search the docs"
      aria-keyshortcuts="Control+K Meta+K"
      className={`flex h-10 cursor-pointer items-center gap-2 rounded-lg text-sm focus-visible:outline-2 focus-visible:outline-violet-500 ${compact ? "w-10 justify-center" : "w-60 border px-3"}`}
      style={{ borderColor: currentColors.border, backgroundColor: "transparent", color: currentColors.text }}
    >
      <Search className="size-4.5 shrink-0" aria-hidden="true" />
      {!compact && (
        <>
          <span className="opacity-75">Search</span>
          <kbd className="ml-auto rounded border px-1.5 font-sans text-xs opacity-75" style={{ borderColor: currentColors.border }}>
            {shortcut}
          </kbd>
        </>
      )}
    </button>
  );
}
