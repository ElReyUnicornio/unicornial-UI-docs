/** Minimal syntax tint for the dark code panels. */
export default function Code({ children }: { children: string }) {
  const parts = children.split(
    /(\bimport\b|\bfrom\b|'[^']*'|"[^"]*"|<\/?[A-Z][A-Za-z]*|\b(?:label|type|variant|name|validator|themeVariant)(?==))/g,
  );
  return (
    <>
      {parts.map((part, i) => {
        let color: string | undefined;
        if (/^(import|from)$/.test(part)) color = "#D8B4FE";
        else if (/^['"]/.test(part)) color = "#A5F3C9";
        else if (/^<\/?[A-Z]/.test(part)) color = "#FDE68A";
        else if (/^(label|type|variant|name|validator|themeVariant)$/.test(part)) color = "#A5D8FF";
        return color ? (
          <span key={i} style={{ color }}>
            {part}
          </span>
        ) : (
          part
        );
      })}
    </>
  );
}
