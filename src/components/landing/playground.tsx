import { useState } from "react";
import { Button, Switch } from "unicornial-ui";
import { MONO, looks } from "../../constants/landing";
import { glassBox } from "../../constants/styles";
import type { Palette } from "../../types/palette";
import Code from "../atoms/code";
import Handles from "../atoms/handles";
import SectionHead from "../atoms/sectionHead";
import Segmented from "../atoms/segmented";

const variants = ["primary", "secondary", "outline", "ghost"] as const;
const sizes = ["sm", "md", "lg"] as const;

export default function Playground({ p, setDark }: { p: Palette; setDark: (v: boolean) => void }) {
  const [variant, setVariant] = useState<(typeof variants)[number]>("primary");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [look, setLook] = useState<(typeof looks)[number]>("glass");
  const glass = look === "glass";
  const dark = p.dark;
  const themeVariant = glass ? "glass" : undefined;

  const stageBg = glass
    ? dark
      ? "radial-gradient(400px 260px at 10% 0%, rgba(56,120,160,0.55), transparent 70%), radial-gradient(400px 260px at 100% 10%, rgba(120,60,170,0.55), transparent 70%), radial-gradient(500px 300px at 60% 110%, rgba(60,50,150,0.6), transparent 70%), #120E22"
      : "radial-gradient(400px 260px at 10% 0%, #C9EEFF, transparent 70%), radial-gradient(400px 260px at 100% 10%, #F3D3FB, transparent 70%), radial-gradient(500px 300px at 60% 110%, #C9C3FF, transparent 70%), #EEEBFB"
    : dark
      ? "#121019"
      : "#FFFFFF";

  return (
    <section id="playground" className="wrap section flex flex-col gap-10">
      <SectionHead
        p={p}
        title="Change a prop and see its code"
        text="Pick a variant, size and look. The button and its code update together. Dark mode changes the whole page, not the code."
      />
      <div
        className="flex flex-wrap overflow-hidden"
        style={{ ...glassBox(p, 26), boxShadow: `0 20px 60px -34px ${p.shadow}` }}
      >
        <div className="flex flex-col min-w-0" style={{ flex: "999 1 min(540px, 100%)" }}>
          <div
            className="relative flex flex-1 items-center justify-center"
            style={{ minHeight: 360, padding: "72px 28px", background: stageBg }}
          >
            <span
              className="absolute"
              style={{
                left: 22,
                top: 18,
                fontFamily: MONO,
                fontSize: 12,
                color: dark ? "#C9C3E6" : "#4B4860",
              }}
            >
              Look: {look} · {dark ? "dark" : "light"}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-16">
              {variants.map((v) => {
                const selected = v === variant;
                return (
                  <div key={v} className="relative inline-flex">
                    <Button
                      type="button"
                      variant={v}
                      size={size}
                      themeVariant={themeVariant}
                      onClick={() => setVariant(v)}
                    >
                      {v}
                    </Button>
                    {selected && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute pointer-events-none"
                          style={{ inset: -7, outline: "1.5px solid #A855F7" }}
                        />
                        <Handles color="#A855F7" inset={11} />
                        <span
                          aria-hidden="true"
                          className="absolute whitespace-nowrap"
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
                          Button · {size}
                        </span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div
            style={{ padding: "16px 22px", background: "rgba(22,16,44,0.92)", overflowX: "auto" }}
          >
            <code
              className="whitespace-nowrap"
              style={{ fontFamily: MONO, fontSize: 14, color: "#ECEAF6" }}
            >
              <Code>{`<Button variant="${variant}" size="${size}"${glass ? ' themeVariant="glass"' : ""}>${variant}</Button>`}</Code>
            </code>
          </div>
        </div>

        <aside
          aria-label="Properties"
          className="flex flex-col min-w-0"
          style={{ flex: "1 1 280px", borderLeft: `1px solid ${p.edge}`, background: p.glass }}
        >
          <div
            className="flex items-center justify-between"
            style={{ padding: "16px 22px", borderBottom: "1px solid rgba(127,127,160,0.18)" }}
          >
            <span style={{ fontSize: 14, fontWeight: 700 }}>Properties</span>
            <span style={{ fontFamily: MONO, fontSize: 12, color: p.muted }}>Button</span>
          </div>
          <div className="flex flex-col gap-5" style={{ padding: 22 }}>
            <Segmented
              label="Variant"
              options={variants}
              value={variant}
              onPick={setVariant}
              cols={2}
            />
            <Segmented label="Size" options={sizes} value={size} onPick={setSize} />
            <Segmented label="Look" options={looks} value={look} onPick={setLook} />
            <Switch label="Dark mode (whole page)" checked={dark} onChange={setDark} />
            <p
              style={{
                margin: 0,
                paddingTop: 16,
                borderTop: "1px solid rgba(127,127,160,0.18)",
                fontSize: 13,
                lineHeight: 1.6,
                color: p.muted,
              }}
            >
              To use the glass look elsewhere, pass themeVariant="glass" to a component. Overlay
              functions take "glass" as an argument.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
