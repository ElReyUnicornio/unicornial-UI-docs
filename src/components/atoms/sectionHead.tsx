import { h2Style } from "../../constants/styles";
import type { Palette } from "../../types/palette";

export default function SectionHead({ p, title, text }: { p: Palette; title: string; text?: string }) {
  return (
    <div className="flex flex-col gap-3.5 max-w-3xl">
      <h2 style={h2Style}>{title}</h2>
      {text && <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: p.body }}>{text}</p>}
    </div>
  );
}
