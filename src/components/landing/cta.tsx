import { Link } from "react-router-dom";
import Logo from "../../assets/logo.svg";
import { ACCENT, README } from "../../constants/landing";
import type { Palette } from "../../types/palette";
import Cursor from "../atoms/cursor";

export default function Cta({ p }: { p: Palette }) {
  return (
    <section className="wrap section">
      <div
        className="relative flex flex-col items-center gap-6 text-center"
        style={{
          padding: "clamp(48px, 8vw, 104px) 24px",
          borderRadius: 32,
          backgroundColor: p.dark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.45)",
          backgroundImage: `linear-gradient(${p.grid} 1px, transparent 1px), linear-gradient(90deg, ${p.grid} 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          border: `1px solid ${p.edge}`,
          boxShadow: `0 24px 70px -40px ${p.shadow}`,
        }}
      >
        <img src={Logo} alt="" style={{ width: 64, height: 69, objectFit: "contain" }} />
        <h2
          style={{
            margin: 0,
            fontWeight: 800,
            fontSize: "clamp(36px, 5.5vw, 68px)",
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            maxWidth: "13em",
            textWrap: "balance",
          }}
        >
          Turn your wireframes into a working UI
        </h2>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: p.body, maxWidth: "34em" }}>
          It's free and open source. Built by Unicornial Software.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={README}
            className="inline-flex items-center"
            style={{
              padding: "0 26px",
              height: 50,
              borderRadius: 999,
              background: ACCENT,
              color: "#fff",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 16,
            }}
          >
            Quick start
          </a>
          <Link
            to="/docs"
            className="inline-flex items-center"
            style={{
              padding: "0 26px",
              height: 50,
              borderRadius: 999,
              background: p.glassStrong,
              border: `1px solid ${p.edge}`,
              color: p.ink,
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 16,
              boxSizing: "border-box",
            }}
          >
            Browse the docs
          </Link>
        </div>
        <span
          aria-hidden="true"
          className="hidden md:block absolute"
          style={{ left: "10%", top: 56 }}
        >
          <Cursor name="Ana" color="#BE185D" className="relative" />
        </span>
        <span
          aria-hidden="true"
          className="hidden md:block absolute"
          style={{ right: "12%", bottom: 60 }}
        >
          <Cursor name="You" color={ACCENT} className="relative" />
        </span>
      </div>
    </section>
  );
}
