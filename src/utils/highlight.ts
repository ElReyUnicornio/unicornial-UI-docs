import type { Language, Token, TokenType } from "../types/code";

const KEYWORDS = new Set(
  (
    "abstract any as asserts async await bigint boolean break case catch class const continue " +
    "debugger declare default delete do else enum export extends false finally for from function " +
    "get if implements import in infer instanceof interface is keyof let namespace never new null " +
    "number object of private protected public readonly return satisfies set static string super " +
    "switch symbol this throw true try type typeof undefined unique unknown var void while yield"
  ).split(" "),
);

// sticky regexes: each one only matches at the current position
const COMMENT = /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)/y;
const STRING = /"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?/y;
const REGEX = /\/(?![/*\s])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\[\n])+\/[a-z]*/y;
const NUMBER = /(?:0[xXbBoO][\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)n?/y;
const WORD = /[A-Za-z_$][\w$]*/y;
const SPACE = /\s+/y;
const TEMPLATE_TEXT = /(?:\\[\s\S]|\$(?!\{)|[^`\\$])+/y;
// `<div`, `<Form.Field`, `<>`, but not the generic arrows `<T,>` or `<T extends U>`
const JSX_OPEN = /<(?=>|[A-Za-z][\w$.:-]*(?!\s*,|\s+extends\b)(?![\w$.:-]))/y;
const TAG_NAME = /[A-Za-z][\w$.:-]*/y;
const ATTRIBUTE = /[A-Za-z_$][\w$:-]*/y;
const JSX_TEXT = /[^<{]+/y;

/**
 * Small highlighter for TypeScript and TSX snippets. It is not a parser: it knows enough to
 * color docs examples. Joining the token values always gives back the original code.
 */
export function highlight(code: string, language: Language = "tsx"): Token[] {
  const tokens: Token[] = [];
  let pos = 0;
  // last token that isn't blank or a comment; tells apart `a < b` from `<b>`, and `/` from a regex
  let last: Token | undefined;

  const push = (type: TokenType, value: string) => {
    const token = { type, value };
    tokens.push(token);
    if (type !== "comment" && value.trim()) last = token;
    pos += value.length;
  };
  const peek = (regex: RegExp) => {
    regex.lastIndex = pos;
    return regex.exec(code)?.[0];
  };
  const eat = (regex: RegExp, type: TokenType) => {
    const value = peek(regex);
    if (value) push(type, value);
    return Boolean(value);
  };

  /** True when the next thing can start a value, not continue one. */
  const expectsValue = () => {
    if (!last) return true;
    if (last.type === "keyword") return !/^(this|super|true|false|null|undefined)$/.test(last.value);
    if (last.type === "string" || last.type === "number") return false;
    return !/[\w$)\]]$/.test(last.value);
  };
  // a new line also allows JSX, because snippets often leave out semicolons
  const startsJsx = () =>
    language === "tsx" &&
    peek(JSX_OPEN) !== undefined &&
    (expectsValue() || /\n\s*$/.test(code.slice(0, pos)));

  /** Reads code until the end, or until the `}` that closes the current `{`. */
  function readCode(nested: boolean) {
    let depth = 0;
    while (pos < code.length) {
      const char = code[pos];
      if (eat(SPACE, "plain") || eat(COMMENT, "comment") || eat(STRING, "string")) continue;
      if (char === "`") readTemplate();
      else if (char === "/" && expectsValue() && eat(REGEX, "string")) continue;
      else if (char === "<" && startsJsx()) readElement();
      else if (eat(NUMBER, "number")) continue;
      else if (peek(WORD)) readWord();
      else if (char === "}" && nested && depth === 0) return;
      else {
        if (char === "{") depth++;
        if (char === "}") depth--;
        push("plain", char);
      }
    }
  }

  function readWord() {
    const word = peek(WORD)!;
    const after = code.slice(pos + word.length);
    const isMember = code[pos - 1] === "." && code[pos - 2] !== ".";
    const isKey = /^\??:/.test(after);
    let type: TokenType = "plain";
    if (KEYWORDS.has(word) && !isMember && !isKey) type = "keyword";
    else if (/^\s*(?:<[\w\s,.[\]|]*>)?\(/.test(after)) type = "function";
    else if (/^[A-Z](?=.*[a-z])/.test(word)) type = "type";
    push(type, word);
  }

  /** `{ ... }` inside a template or JSX; `open` is `{` or `${`. */
  function readBraces(open: string) {
    push("plain", open);
    readCode(true);
    if (code[pos] === "}") push("plain", "}");
  }

  function readTemplate() {
    push("string", "`");
    while (pos < code.length) {
      if (eat(TEMPLATE_TEXT, "string")) continue;
      if (code[pos] === "`") return push("string", "`");
      if (code.startsWith("${", pos)) readBraces("${");
      else push("string", code[pos]);
    }
  }

  function readElement() {
    push("plain", "<");
    eat(TAG_NAME, "tag");
    // attributes, up to `>` or `/>`
    while (pos < code.length) {
      if (code.startsWith("/>", pos)) return push("plain", "/>");
      if (code[pos] === ">") {
        push("plain", ">");
        return readChildren();
      }
      if (code[pos] === "{") readBraces("{");
      else if (!(eat(SPACE, "plain") || eat(COMMENT, "comment") || eat(STRING, "string") || eat(ATTRIBUTE, "attribute")))
        push("plain", code[pos]);
    }
  }

  function readChildren() {
    while (pos < code.length) {
      if (eat(JSX_TEXT, "plain")) continue;
      if (code[pos] === "{") readBraces("{");
      else if (code.startsWith("</", pos)) {
        push("plain", "</");
        eat(TAG_NAME, "tag");
        eat(SPACE, "plain");
        if (code[pos] === ">") push("plain", ">");
        return;
      } else if (peek(JSX_OPEN) !== undefined) readElement();
      else push("plain", code[pos]);
    }
  }

  // terminal commands only get their `#` comments tinted
  if (language === "bash")
    return code
      .split(/(^#[^\n]*)/gm)
      .filter(Boolean)
      .map((value) => ({ type: value.startsWith("#") ? "comment" : "plain", value }));

  readCode(false);
  return tokens;
}
