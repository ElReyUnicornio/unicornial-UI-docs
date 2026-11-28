import { Button, Input, Switch } from "unicornial-ui";
import { MONO, looks } from "../../constants/landing";
import type { Palette } from "../../types/palette";
import SectionHead from "../atoms/sectionHead";

export default function Looks({ p }: { p: Palette & { setDark: (v: boolean) => void } }) {
  return (
    <section id="looks" className="wrap section flex flex-col gap-10">
      <SectionHead
        p={p}
        title="Two looks and two modes, from the same code"
        text="These are the real components. Only themeVariant differs between the two panels. Switch dark mode on or off to see both adapt."
      />
      <div className="flex flex-col gap-4">
        <Switch label="Dark mode (whole page)" checked={p.dark} onChange={p.setDark} />
        <div
          className="grid gap-3.5"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))" }}
        >
          {looks.map((look) => {
            const themeVariant = look === "glass" ? "glass" : undefined;
            return (
              <div
                key={look}
                className="flex flex-col gap-4"
                style={{
                  padding: 24,
                  borderRadius: 22,
                  border: `1px solid ${p.edge}`,
                  background:
                    look === "glass" ? `${p.pageImage}, ${p.page}` : p.dark ? "#121019" : "#FFFFFF",
                }}
              >
                <span style={{ fontFamily: MONO, fontSize: 12, color: p.muted }}>
                  Look: {look} · {p.dark ? "dark" : "light"}
                </span>
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  themeVariant={themeVariant}
                />
                <Switch label="Email me updates" defaultChecked themeVariant={themeVariant} />
                <div className="flex gap-2">
                  <Button type="button" themeVariant={themeVariant}>
                    Primary
                  </Button>
                  <Button type="button" variant="outline" themeVariant={themeVariant}>
                    Outline
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
