import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { FromFrameMessage, Look, ToFrameMessage } from "../../types/playground";

type PreviewFrameProps = {
  src: string;
  title: string;
  height?: number;
  values: Record<string, unknown>;
  look: Look;
  dark: boolean;
  onSet: (prop: string, value: unknown) => void;
};

/**
 * The preview in its own document. The library's theme is written on `<html>`,
 * so this is what lets a playground have its own dark mode.
 */
export default function PreviewFrame({ src, title, height, values, look, dark, onSet }: PreviewFrameProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  // only the first mode goes in the URL; changing `src` later would reload the frame
  const [initialSrc] = useState(() => `${src}?mode=${dark ? "dark" : "light"}`);

  const send = () => {
    const message: ToFrameMessage = { type: "playground:state", values, look, dark };
    frame.current?.contentWindow?.postMessage(message, window.location.origin);
  };

  const receive = useEffectEvent((event: MessageEvent<FromFrameMessage>) => {
    if (event.origin !== window.location.origin) return;
    if (event.source !== frame.current?.contentWindow) return;
    if (event.data.type === "playground:ready") send();
    // replayed on the page, where the docs listen for it
    if (event.data.type === "playground:search")
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }));
    if (event.data.type === "playground:set") onSet(event.data.prop, event.data.value);
  });

  useEffect(() => {
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  useEffect(send);

  return (
    <iframe
      ref={frame}
      src={initialSrc}
      title={title}
      className="playground-frame block w-full flex-1"
      style={{ minHeight: height, border: 0 }}
    />
  );
}
