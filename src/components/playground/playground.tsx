import { createElement, useContext, useState, type ComponentProps } from "react";
import { Switch, useTheme } from "unicornial-ui";
import { MONO, looks as lookOptions } from "../../constants/landing";
import { PlaygroundModeContext } from "../../context/playgroundMode";
import { glassBox } from "../../constants/styles";
import type { AnyComponent, Control, Look, PlaygroundProps } from "../../types/playground";
import { palette } from "../../utils/palette";
import { toJsx } from "../../utils/toJsx";
import CodeBlock from "../atoms/codeBlock";
import Segmented from "../atoms/segmented";
import ControlField from "./controlField";
import FramedPreview from "./framedPreview";
import PlaygroundStage from "./playgroundStage";
import PreviewFrame from "./previewFrame";

/** Preview, code and prop controls for any component. */
export default function Playground<C extends AnyComponent>({
  component,
  name,
  controls,
  defaults,
  looks = false,
  previewWidth,
  previewHeight,
  render,
  code,
  snippet,
}: PlaygroundProps<C>) {
  const initial = (defaults ?? {}) as Record<string, unknown>;
  const [values, setValues] = useState(initial);
  const [look, setLook] = useState<Look>("glass");
  const { dark, setDarkMode } = useTheme();
  const p = palette(dark.enabled);
  const playgroundMode = useContext(PlaygroundModeContext);
  // with a framed preview the playground has its own dark mode; until it's used, it follows the page
  const [ownDark, setOwnDark] = useState<boolean>();
  const framed = playgroundMode.role === "host";
  const isDark = ownDark ?? dark.enabled;

  const withLook = (current: Record<string, unknown>, currentLook: Look) =>
    looks ? { ...current, themeVariant: currentLook === "glass" ? "glass" : undefined } : current;
  const props = withLook(values, look);
  const setProp = (prop: PropertyKey, value: unknown) =>
    setValues((current) => ({ ...current, [prop]: value }));
  const preview = (current: Record<string, unknown>, set: typeof setProp) =>
    render
      ? render(current as ComponentProps<C>, set)
      : createElement(component as AnyComponent, current);

  if (playgroundMode.role === "frame")
    return (
      <FramedPreview
        name={name}
        looks={looks}
        previewWidth={previewWidth}
        alignTop={previewHeight !== undefined}
        initial={initial}
      >
        {(current, currentLook, set) => preview(withLook(current, currentLook), set)}
      </FramedPreview>
    );

  return (
    // a container, so the layout follows the playground's width and not the screen's
    <div className="playground-container">
    <div
      className="playground overflow-hidden"
      style={{ ...glassBox(p, 26), boxShadow: `0 20px 60px -34px ${p.shadow}`, color: p.ink }}
    >
      <div className="playground-preview flex min-w-0 flex-col">
        {playgroundMode.role === "host" ? (
          <PreviewFrame
            src={playgroundMode.src}
            title={`${name} preview`}
            height={previewHeight}
            values={values}
            look={look}
            dark={isDark}
            onSet={setProp}
          />
        ) : (
          <PlaygroundStage
            name={name}
            look={looks ? look : undefined}
            previewWidth={previewWidth}
            alignTop={previewHeight !== undefined}
          >
            {preview(props, setProp)}
          </PlaygroundStage>
        )}
      </div>

      <aside
        aria-label={`${name} properties`}
        className="playground-properties flex min-w-0 flex-col"
        style={{ borderColor: p.edge, background: p.glass }}
      >
        <div
          className="flex items-center justify-between"
          style={{ padding: "16px 22px", borderBottom: "1px solid rgba(127,127,160,0.18)" }}
        >
          <span style={{ fontSize: 14, fontWeight: 700 }}>Properties</span>
          <span style={{ fontFamily: MONO, fontSize: 12, color: p.muted }}>{name}</span>
        </div>
        <div className="playground-panel flex flex-col gap-5" style={{ padding: 22 }}>
          {Object.entries(controls as Record<string, Control>).map(([prop, control]) => (
            <ControlField
              key={prop}
              name={prop}
              control={control}
              value={values[prop]}
              onChange={(value) => setProp(prop, value)}
            />
          ))}
          {looks && <Segmented label="Look" options={lookOptions} value={look} onPick={setLook} />}
          <Switch
            label={framed ? "Dark preview" : "Dark mode (whole page)"}
            checked={framed ? isDark : dark.enabled}
            onChange={framed ? setOwnDark : setDarkMode}
          />
        </div>
      </aside>

      {/* after the controls in the document, so the tab order matches every layout */}
      <CodeBlock label={`${name} code`} className="playground-code" style={{ borderRadius: 0 }}>
        {code ? code(props as ComponentProps<C>) : toJsx(name, props, initial, snippet)}
      </CodeBlock>
    </div>
    </div>
  );
}
