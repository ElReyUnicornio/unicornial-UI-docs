type Props = Record<string, unknown>;

/** Only values that can be written back as code: no functions, elements or class instances. */
function isLiteral(value: unknown): boolean {
  if (value === null || ["string", "number", "boolean"].includes(typeof value)) return true;
  if (Array.isArray(value)) return value.every(isLiteral);
  if (typeof value !== "object" || "$$typeof" in value) return false;
  return Object.getPrototypeOf(value) === Object.prototype && Object.values(value).every(isLiteral);
}

/** An object or array as someone would type it: bare keys, and one entry per line when long. */
function literal(value: unknown, indent = "  "): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  const array = Array.isArray(value);
  const entries = Object.entries(value).map(([key, item]) => {
    const text = literal(item, `${indent}  `);
    if (array) return text;
    return `${/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: ${text}`;
  });
  const [open, close] = array ? ["[", "]"] : ["{", "}"];
  const line = array ? `[${entries.join(", ")}]` : `{ ${entries.join(", ")} }`;
  if (line.length <= 48) return line;
  return `${open}\n${entries.map((entry) => `${indent}  ${entry},`).join("\n")}\n${indent}${close}`;
}

function attribute(name: string, value: unknown, defaultValue: unknown) {
  if (value === undefined || value === "" || !isLiteral(value)) return;
  if (value === true) return name;
  // `false` only matters when it turns off something that started on
  if (value === false) return defaultValue === true ? `${name}={false}` : undefined;
  if (typeof value === "string")
    return /["\\\n&]/.test(value) ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`;
  return `${name}={${literal(value)}}`;
}

function childText(children: unknown) {
  if (typeof children === "number") return String(children);
  if (typeof children !== "string" || children === "") return;
  // characters and edge spaces that JSX text would change
  return /[<>{}&\n]|^\s|\s$/.test(children) ? `{${JSON.stringify(children)}}` : children;
}

export type JsxOptions = {
  /** The library's defaults: a prop equal to its default is left out. */
  omit?: Props;
  /** Writes a prop under another name, e.g. `value` as `defaultValue`, so the snippet works alone. */
  rename?: Record<string, string>;
};

/** The JSX that renders `name` with these props. */
export function toJsx(name: string, props: object, defaults: Props = {}, options: JsxOptions = {}) {
  const values = props as Props;
  const attributes = Object.entries(values)
    .filter(([key, value]) => key !== "children" && !(options.omit && key in options.omit && options.omit[key] === value))
    .map(([key, value]) => attribute(options.rename?.[key] ?? key, value, defaults[key]))
    .filter((text) => text !== undefined);
  const children = childText(values.children);
  const close = children === undefined ? " />" : `>${children}</${name}>`;
  const line = `<${[name, ...attributes].join(" ")}${close}`;
  if (line.length <= 70 || attributes.length === 0) return line;
  const open = `<${name}\n${attributes.map((text) => `  ${text}`).join("\n")}`;
  return children === undefined ? `${open}\n/>` : `${open}\n>\n  ${children}\n</${name}>`;
}
