import { Moon, Sun } from "flowbite-react-icons/outline";
import type { Palette } from "../../types/palette";

export default function ThemeToggle({ p, setDark }: { p: Palette; setDark: (v: boolean) => void }) {
  const label = p.dark ? "Switch to light mode" : "Switch to dark mode";
  const Icon = p.dark ? Sun : Moon;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setDark(!p.dark)}
      className="flex items-center justify-center rounded-full cursor-pointer hover:bg-hover"
      style={{ width: 44, height: 44, border: 0, color: p.ink }}
    >
      <Icon width={20} height={20} aria-hidden="true" />
    </button>
  );
}
