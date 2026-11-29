import { useParams } from "react-router-dom";
import { useTheme } from "unicornial-ui";
import { componentPages } from "../constants/componentDocs";
import { PlaygroundModeContext } from "../context/playgroundMode";

/** Only the live preview of a component's playground, to be shown in a frame. */
export default function Preview() {
  const { slug } = useParams();
  const { currentColors, dark } = useTheme();
  const entry = componentPages.find((page) => page.slug === slug);
  if (!entry) return null;

  return (
    <div
      style={{
        colorScheme: dark.enabled ? "dark" : "light",
        backgroundColor: currentColors.background,
        color: currentColors.text,
      }}
    >
      <PlaygroundModeContext value={{ role: "frame" }}>
        <entry.Page />
      </PlaygroundModeContext>
    </div>
  );
}
