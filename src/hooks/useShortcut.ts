import { useEffect, useEffectEvent } from "react";

/** Calls `onPress` on Ctrl + key (⌘ on Mac), instead of the browser's own shortcut. */
export default function useShortcut(key: string, onPress: () => void) {
  const handle = useEffectEvent((event: KeyboardEvent) => {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.key.toLowerCase() !== key) return;
    event.preventDefault();
    onPress();
  });

  useEffect(() => {
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);
}
