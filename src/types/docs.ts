import type { ComponentType, SVGProps } from "react";

export type ComponentPage = {
  /** Route under /docs/components/. */
  slug: string;
  label: string;
  description: string;
  Page: ComponentType;
};

export type ComponentCategory = {
  title: string;
  pages: ComponentPage[];
};

export type DocsNavPage = {
  /** Route under /docs/. */
  path: string;
  label: string;
  badge?: string;
};

export type DocsNavSection = {
  title: string;
  /** Shown for the section in the collapsed sidebar. */
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  pages: DocsNavPage[];
};

export type ApiRow = {
  name: string;
  /** Type of a prop or argument, or the signature of a function. */
  type: string;
  /** The library's default; leave out when there is none. */
  default?: string;
  required?: boolean;
  description: string;
};

export type ApiSection = {
  title: string;
  rows: ApiRow[];
};
