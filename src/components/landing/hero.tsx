import type { CSSProperties } from "react";
import { ArrowRight, Grid } from "flowbite-react-icons/outline";
import { Wireframe } from "unicornial-ui";
import { heroCode } from "../../constants/heroCode";
import { ACCENT, MONO, README } from "../../constants/landing";
import { glassBox } from "../../constants/styles";
import type { Palette } from "../../types/palette";
import Code from "../atoms/code";
import Cursor from "../atoms/cursor";
import Handles from "../atoms/handles";
import HeroForm from "./heroForm";
import InstallBox from "./installBox";

export default function Hero({ p }: { p: Palette }) {
  const stage = (dark: boolean): CSSProperties => ({
    padding: 22,
    ...glassBox(p),
    ...(dark
      ? {
          background: "rgba(22,16,44,0.88)",
          borderColor: "rgba(255,255,255,0.12)",
          boxShadow: "0 20px 50px -26px rgba(40,20,100,0.7)",
        }
      : {}),
  });
  return (
    <section
      id="top"
      style={{
        backgroundImage: `linear-gradient(${p.grid} 1px, transparent 1px), linear-gradient(90deg, ${p.grid} 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
        backgroundPosition: "center top",
      }}
    >
      <div className="wrap flex flex-col gap-14 pt-33 md:pt-39 pb-14 md:pb-16">
        <div className="flex flex-col gap-6" style={{ maxWidth: 920 }}>
          <span
            className="inline-flex self-start items-center gap-2"
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              background: p.glassStrong,
              border: `1px solid ${p.edge}`,
              fontFamily: MONO,
              fontSize: 12,
              color: p.muted,
            }}
          >
            <Grid width={12} height={12} color={p.link} aria-hidden="true" />
            v1.1.1 · open source · Apache 2.0
          </span>
          <h1
            style={{
              margin: 0,
              fontWeight: 800,
              fontSize: "clamp(44px, 7vw, 88px)",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              textWrap: "balance",
            }}
          >
            Every component you need.
            <br />
            <span
              className="relative inline-block"
              style={{
                marginTop: 10,
                padding: "0 8px",
                outline: `1.5px solid ${ACCENT}`,
                color: p.accentText,
              }}
            >
              None of the weight.
              <Handles color={ACCENT} />
            </span>
          </h1>
          <p
            style={{
              margin: "22px 0 0",
              fontSize: 19,
              lineHeight: 1.6,
              color: p.body,
              maxWidth: "36em",
            }}
          >
            Unicornial UI is a lightweight, open-source React library with buttons, forms, controls,
            alerts, overlays and navigation in one package. Open a modal, confirm dialog or toast
            with one function call, even from code outside React.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={README}
              className="inline-flex items-center gap-2"
              style={{
                padding: "0 24px",
                height: 50,
                borderRadius: 999,
                background: ACCENT,
                color: "#fff",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 16,
                boxShadow: `0 12px 30px -14px ${ACCENT}`,
              }}
            >
              Quick start
              <ArrowRight width={16} height={16} aria-hidden="true" />
            </a>
            <InstallBox p={p} />
          </div>
        </div>

        {/* wireframe -> design -> code */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-3.5 min-w-0" style={stage(false)}>
            <span style={{ fontFamily: MONO, fontSize: 12, color: p.muted }}>01 — Wireframe</span>
            <Wireframe className="flex-1" style={{ minHeight: 210 }}>
              <Wireframe.Block shape="text" width="40%" height={14} />
              <Wireframe.Block shape="text" width="22%" className="mt-1" />
              <Wireframe.Block />
              <Wireframe.Block shape="text" width="28%" />
              <Wireframe.Block />
              <Wireframe.Row>
                <Wireframe.Block tone="fill" width={88} height={36} />
                <Wireframe.Block width={72} height={36} />
              </Wireframe.Row>
            </Wireframe>
          </div>

          <div className="flex flex-col gap-3.5 min-w-0" style={stage(false)}>
            <span style={{ fontFamily: MONO, fontSize: 12, color: p.muted }}>
              02 — Try the live form
            </span>
            <div
              className="relative flex flex-col"
              style={{
                padding: 20,
                minHeight: 210,
                background: p.glassStrong,
                border: `1px solid ${p.edge}`,
                borderRadius: 18,
                boxShadow: `0 14px 40px -24px ${p.shadow}`,
              }}
            >
              <HeroForm />
              <Cursor name="Ana" color="#BE185D" className="right-6 -bottom-4" />
            </div>
          </div>

          <div
            className="flex flex-col gap-3.5 min-w-0 md:col-span-2 lg:col-span-1"
            style={stage(true)}
          >
            <span style={{ fontFamily: MONO, fontSize: 12, color: "#B9B3D6" }}>
              03 — The code behind it
            </span>
            <pre
              style={{
                margin: 0,
                minHeight: 210,
                overflowX: "auto",
                fontFamily: MONO,
                fontSize: 12.5,
                lineHeight: 1.75,
                whiteSpace: "pre-wrap",
                color: "#ECEAF6",
              }}
            >
              <Code>{heroCode}</Code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
