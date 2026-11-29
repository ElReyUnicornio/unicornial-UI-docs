/** A color value next to a sample of it. */
export default function Swatch({ color }: { color: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden="true" className="size-4 rounded border border-border" style={{ background: color }} />
      {color}
    </span>
  );
}
