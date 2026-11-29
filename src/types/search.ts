export type SearchEntry = {
  /** Route under /docs/. */
  path: string;
  label: string;
  section: string;
  description: string;
  /** Other names people look for: functions, subcomponents, hooks. */
  keywords: string;
};
