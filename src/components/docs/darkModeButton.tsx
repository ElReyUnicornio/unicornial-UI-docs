import { Moon, Sun } from "flowbite-react-icons/outline";
import { Button, useTheme } from "unicornial-ui";

export default function DarkModeButton({ themeVariant }: { themeVariant?: string }) {
  const { dark, setDarkMode } = useTheme();
  const label = dark.enabled ? "Switch to light mode" : "Switch to dark mode";
  // shows the mode you get by pressing it
  const Icon = dark.enabled ? Sun : Moon;

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      themeVariant={themeVariant}
      aria-label={label}
      title={label}
      onClick={() => setDarkMode(!dark.enabled)}
    >
      <Icon className="size-5" aria-hidden="true" />
    </Button>
  );
}
