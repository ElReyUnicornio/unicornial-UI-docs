import { createElement, useState, type ComponentProps } from "react";
import { Switch, useTheme } from "unicornial-ui";
import { MONO, looks as lookOptions } from "../../constants/landing";
import { stageBackgrounds } from "../../constants/playground";
import { glassBox } from "../../constants/styles";
import type { AnyComponent, Control, PlaygroundProps } from "../../types/playground";
import { palette } from "../../utils/palette";
import { toJsx } from "../../utils/toJsx";
import CodeBlock from "../atoms/codeBlock";
import Handles from "../atoms/handles";
import Segmented from "../atoms/segmented";
import ControlField from "./controlField";

/** Preview, code and prop controls for any component. */
export default function Playground<C extends AnyComponent>({
  component,
  name,
  controls,
  defaults,
  looks = false,
  render,
}: PlaygroundProps<C>) {
  const initial = (defaults ?? {}) as Record<string, unknown>;
  const [values, setValues] = useState(initial);
  const [look, setLook] = useState<(typeof lookOptions)[number]>("glass");
  const { dark, setDarkMode } = useTheme();
  const p = palette(dark.enabled);
  const mode = dark.enabled ? "dark" : "light";
  const stage = looks ? look : "default";

  const props = looks
    ? { ...values, themeVariant: look === "glass" ? "glass" : undefined }
    : values;
  const setProp = (prop: PropertyKey, value: unknown) =>
    setValues((current) => ({ ...current, [prop]: value }));

  return (
    <div
      className="flex flex-wrap overflow-hidden"
      style={{ ...glassBox(p, 26), boxShadow: `0 20px 60px -34px ${p.shadow}`, color: p.ink }}
    >
      <div className="flex flex-col min-w-0" style={{ flex: "999 1 min(540px, 100%)" }}>
        <div
          className="relative flex flex-1 items-center justify-center"
          style={{ minHeight: 360, padding: "72px 28px", background: stageBackgrounds[stage][mode] }}
        >
          <span
            className="absolute"
            style={{ left: 22, top: 18, fontFamily: MONO, fontSize: 12, color: p.muted }}
          >
            {looks ? `Look: ${look} · ` : ""}
            {mode}
          </span>
          <div className="relative inline-flex max-w-full">
            {render
              ? render(props as ComponentProps<C>, setProp)
              : createElement(component as AnyComponent, props)}
            <span
              aria-hidden="true"
              className="absolute pointer-events-none"
              style={{ inset: -7, outline: "1.5px solid #A855F7" }}
            />
            <Handles color="#A855F7" inset={11} />
            <span
              aria-hidden="true"
              className="absolute whitespace-nowrap pointer-events-none"
              style={{
                left: "50%",
                bottom: -40,
                transform: "translateX(-50%)",
                padding: "3px 8px",
                borderRadius: 6,
                background: "#7E22CE",
                color: "#fff",
                fontFamily: MONO,
                fontSize: 12,
              }}
            >
              {name}
            </span>
          </div>
        </div>
        <CodeBlock label={`${name} code`} style={{ borderRadius: 0 }}>
          {toJsx(name, props, initial)}
        </CodeBlock>
      </div>

      <aside
        aria-label={`${name} properties`}
        className="flex flex-col min-w-0"
        style={{ flex: "1 1 280px", borderLeft: `1px solid ${p.edge}`, background: p.glass }}
      >
        <div
          className="flex items-center justify-between"
          style={{ padding: "16px 22px", borderBottom: "1px solid rgba(127,127,160,0.18)" }}
        >
          <span style={{ fontSize: 14, fontWeight: 700 }}>Properties</span>
          <span style={{ fontFamily: MONO, fontSize: 12, color: p.muted }}>{name}</span>
        </div>
        <div className="flex flex-col gap-5" style={{ padding: 22 }}>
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
          <Switch label="Dark mode (whole page)" checked={dark.enabled} onChange={setDarkMode} />
        </div>
      </aside>
    </div>
  );
}
