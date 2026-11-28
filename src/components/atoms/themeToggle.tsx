import ThemeIcon from "../icons/themeIcon";
import type { Palette } from "../../types/palette";

export default function ThemeToggle({ p, setDark }: { p: Palette; setDark: (v: boolean) => void }) {
  const label = p.dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setDark(!p.dark)}
      className="flex items-center justify-center rounded-full cursor-pointer hover:bg-hover"
      style={{ width: 44, height: 44, border: 0, color: p.ink }}
    >
      <ThemeIcon dark={p.dark} />
    </button>
  );
}
