import type { ComponentProps, ComponentType, ReactNode } from "react";

type Labeled = { label?: string };

export type SelectControl<O extends string | number = string | number> = Labeled & {
  type: "select";
  options: readonly O[];
};
export type BooleanControl = Labeled & { type: "boolean" };
export type TextControl = Labeled & { type: "text" };
export type NumberControl = Labeled & { type: "number"; min?: number; max?: number; step?: number };

export type Control = SelectControl | BooleanControl | TextControl | NumberControl;

/** The controls that make sense for a prop of type `V`. */
type ControlFor<V> =
  | ([Extract<V, string | number>] extends [never] ? never : SelectControl<Extract<V, string | number>>)
  | (boolean extends V ? BooleanControl : never)
  | (string extends V ? TextControl : never)
  | (number extends V ? NumberControl : never);

export type Controls<P> = { [K in keyof P]?: ControlFor<NonNullable<P[K]>> };

// `any` lets components with required props through
export type AnyComponent = ComponentType<any>;

export type PlaygroundProps<C extends AnyComponent> = {
  component: C;
  /** Name shown in the panel and in the code. */
  name: string;
  controls: NoInfer<Controls<ComponentProps<C>>>;
  /** Initial values, also for required props that have no control. */
  defaults?: NoInfer<Partial<ComponentProps<C>>>;
  /** Adds the default / glass selector, passed as `themeVariant`. */
  looks?: boolean;
  /** Custom preview, e.g. to connect `onChange` in controlled components. */
  render?: (
    props: NoInfer<ComponentProps<C>>,
    setProp: <K extends keyof ComponentProps<C>>(name: K, value: ComponentProps<C>[K]) => void,
  ) => ReactNode;
};
