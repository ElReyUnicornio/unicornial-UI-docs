import { Close } from "flowbite-react-icons/outline";
import { useState, type CSSProperties } from "react";
import { Button, Wireframe, showAlert, showDrawer, showModal, showToast } from "unicornial-ui";
import { ACCENT, MONO } from "../../constants/landing";
import { h2Style } from "../../constants/styles";
import type { Palette } from "../../types/palette";
import Code from "../atoms/code";
import Cursor from "../atoms/cursor";

type Side = "left" | "right" | "top" | "bottom";
const sides: Side[] = ["left", "right", "top", "bottom"];

export default function Overlays({ p }: { p: Palette }) {
  const [overlay, setOverlay] = useState<"modal" | "drawer">("modal");
  const [side, setSide] = useState<Side>("right");

  const openModal = () => {
    setOverlay("modal");
    showModal(
      "Hello from the portal",
      <p>This modal was created with showModal().</p>,
      undefined,
      "glass",
    );
  };
  const openDrawer = (s: Side) => {
    setOverlay("drawer");
    setSide(s);
    showDrawer(
      `Drawer ${s}`,
      <p>This drawer was created with showDrawer().</p>,
      undefined,
      "glass",
      s,
    );
  };

  const drawerPos: Record<Side, CSSProperties> = {
    left: { left: 0, top: 0, bottom: 0, width: "42%" },
    right: { right: 0, top: 0, bottom: 0, width: "42%" },
    top: { left: 0, right: 0, top: 0, height: "40%" },
    bottom: { left: 0, right: 0, bottom: 0, height: "40%" },
  };
  const mockCard: CSSProperties = {
    height: 110,
    borderRadius: 18,
    background: p.glass,
    border: `1px solid ${p.edge}`,
    boxSizing: "border-box",
  };
  const panel: CSSProperties = {
    background: p.dark ? "rgba(28,24,44,0.92)" : "rgba(255,255,255,0.85)",
    border: `1px solid ${p.edge}`,
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    boxShadow: "0 24px 60px -24px rgba(40,20,100,0.5)",
    color: p.ink,
  };

  return (
    <section id="overlays-demo" className="wrap section flex flex-wrap items-center gap-10">
      <div className="flex flex-col gap-4 min-w-0" style={{ flex: "1 1 min(380px, 100%)" }}>
        <h2 style={h2Style}>Open a modal with one function call</h2>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: p.body }}>
          Add one ThemeProvider at the root of your app. Then call showModal(), showDrawer(),
          showAlert() or showToast() from anywhere, even outside React. Drawers can open from any of
          the four sides.
        </p>
        <pre
          style={{
            margin: "8px 0 0",
            padding: "20px 22px",
            borderRadius: 18,
            background: "rgba(22,16,44,0.92)",
            whiteSpace: "pre-wrap",
            fontFamily: MONO,
            fontSize: 13,
            lineHeight: 1.75,
            color: "#ECEAF6",
          }}
        >
          <Code>{`import { showModal, showDrawer } from 'unicornial-ui'

`}</Code>
          <span style={{ color: "#A5D8FF" }}>
            {overlay === "modal"
              ? `showModal("Hello from the portal",\n  <p>This modal was created with showModal().</p>,\n  undefined, "glass")`
              : `showDrawer("Drawer ${side}",\n  <p>This drawer was created with showDrawer().</p>,\n  undefined, "glass", "${side}")`}
          </span>
        </pre>
        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={openModal}>
              Open modal
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                showAlert("warning", "Delete this demo draft? Nothing is really deleted.", "glass")
                  .onConfirm(() =>
                    showToast(
                      "You chose Continue. Nothing was deleted.",
                      "success",
                      undefined,
                      undefined,
                      "glass",
                    ),
                  )
                  .onReject(() =>
                    showToast(
                      "You cancelled. Nothing was deleted.",
                      "info",
                      undefined,
                      undefined,
                      "glass",
                    ),
                  )
              }
            >
              Show alert
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                showToast("This is a success toast.", "success", undefined, undefined, "glass")
              }
            >
              Show toast
            </Button>
          </div>
          <div
            role="group"
            aria-label="Open a drawer"
            className="grid grid-cols-2 gap-2 self-start max-[439px]:grid-cols-1"
          >
            {sides.map((s) => (
              <Button key={s} type="button" variant="outline" onClick={() => openDrawer(s)}>
                Open {s} drawer
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative overflow-hidden min-w-0"
        style={{
          flex: "1 1 min(480px, 100%)",
          height: 400,
          borderRadius: 26,
          background: p.dark
            ? "radial-gradient(400px 300px at 10% 0%, rgba(56,120,160,0.5), transparent 70%), radial-gradient(500px 300px at 60% 100%, rgba(90,70,190,0.55), transparent 70%), #120E22"
            : "radial-gradient(400px 300px at 10% 0%, #C9EEFF, transparent 70%), radial-gradient(400px 300px at 100% 20%, #F3D3FB, transparent 70%), radial-gradient(500px 300px at 60% 100%, #B9B2FF, transparent 70%), #EAE6FB",
          border: `1px solid ${p.edge}`,
          boxShadow: `0 20px 60px -34px ${p.shadow}`,
        }}
      >
        <div
          className="absolute inset-0 flex flex-col gap-4"
          style={{ padding: 28, filter: "blur(6px)", opacity: 0.85 }}
        >
          <Wireframe.Block shape="text" width="34%" height={18} />
          <div
            className="grid gap-3.5"
            style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
          >
            <div style={{ ...mockCard, padding: 16 }}>
              <div style={{ width: 90, height: 32, borderRadius: 10, background: ACCENT }} />
            </div>
            <div style={mockCard} />
            <div style={mockCard} />
          </div>
        </div>
        {overlay === "modal" ? (
          <div
            className="absolute flex flex-col gap-3.5"
            style={{
              ...panel,
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: "min(380px, 84%)",
              padding: "22px 24px",
              borderRadius: 20,
              boxSizing: "border-box",
            }}
          >
            <div
              className="flex items-center justify-between"
              style={{ paddingBottom: 12, borderBottom: "1px solid rgba(20,18,31,0.06)" }}
            >
              <span style={{ fontWeight: 700, fontSize: 18 }}>Hello from the portal</span>
              <Close width={18} height={18} color={p.muted} />
            </div>
            <span style={{ fontSize: 14, color: p.body }}>
              This modal was created with showModal().
            </span>
          </div>
        ) : (
          <div
            className="absolute flex flex-col gap-3"
            style={{ ...panel, ...drawerPos[side], padding: 22, boxSizing: "border-box" }}
          >
            <span style={{ fontWeight: 700, fontSize: 16 }}>Drawer · {side}</span>
            <Wireframe.Block shape="text" width="70%" />
            <Wireframe.Block shape="text" width="50%" />
          </div>
        )}
        <Cursor name="Leo" color="#0E7490" className="right-5 bottom-5" />
      </div>
    </section>
  );
}
