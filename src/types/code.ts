export type Language = "ts" | "tsx";

export type TokenType =
  | "plain"
  | "keyword"
  | "string"
  | "number"
  | "comment"
  | "type"
  | "function"
  | "tag"
  | "attribute";

export type Token = { type: TokenType; value: string };
