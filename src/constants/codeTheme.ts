import type { TokenType } from "../types/code";

/** Colors for the dark code panels. */
export const CODE_BG = "rgba(22,16,44,0.92)";
export const CODE_TEXT = "#ECEAF6";

export const tokenColors: Record<Exclude<TokenType, "plain">, string> = {
  keyword: "#D8B4FE",
  string: "#A5F3C9",
  number: "#FDBA74",
  comment: "#9C96BA",
  type: "#FDE68A",
  function: "#93C5FD",
  tag: "#FDE68A",
  attribute: "#A5D8FF",
};
