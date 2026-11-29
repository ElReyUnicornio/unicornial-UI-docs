import { useEffect, useState, type ReactNode } from "react";
import { useTheme } from "unicornial-ui";
import useShortcut from "../../hooks/useShortcut";
import type { FromFrameMessage, Look, ToFrameMessage } from "../../types/playground";
import PlaygroundStage from "./playgroundStage";

type FramedPreviewProps = {
  name: string;
  looks: boolean;
  previewWidth?: number;
  alignTop?: boolean;
  initial: Record<string, unknown>;
  children: (
    values: Record<string, unknown>,
    look: Look,
    setProp: (prop: PropertyKey, value: unknown) => void,
  ) => ReactNode;
};

const toHost = (message: FromFrameMessage) =>
  window.parent.postMessage(message, window.location.origin);

/** Inside the preview frame: shows the state the playground sends. */
export default function FramedPreview({ name, looks, previewWidth, alignTop, initial, children }: FramedPreviewProps) {
  const [state, setState] = useState<{ values: Record<string, unknown>; look: Look }>({
    values: initial,
    look: "glass",
  });
  const { setDarkMode } = useTheme();
  // keys pressed here never reach the docs page, so it is told
  useShortcut("k", () => toHost({ type: "playground:search" }));

  useEffect(() => {
    const receive = (event: MessageEvent<ToFrameMessage>) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data.type !== "playground:state") return;
      setState({ values: event.data.values, look: event.data.look });
      setDarkMode(event.data.dark);
    };
    window.addEventListener("message", receive);
    toHost({ type: "playground:ready" });
    return () => window.removeEventListener("message", receive);
  }, [setDarkMode]);

  return (
    <PlaygroundStage
      name={name}
      look={looks ? state.look : undefined}
      previewWidth={previewWidth}
      alignTop={alignTop}
      style={{ minHeight: "100vh" }}
    >
      {children(state.values, state.look, (prop, value) =>
        toHost({ type: "playground:set", prop: String(prop), value }),
      )}
    </PlaygroundStage>
  );
}
