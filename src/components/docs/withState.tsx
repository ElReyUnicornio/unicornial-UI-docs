import { useState, type ReactNode } from "react";

type WithStateProps<T> = {
  initial: T;
  children: (value: T, setValue: (value: T) => void) => ReactNode;
};

/** Gives an inline example its own state. */
export default function WithState<T>({ initial, children }: WithStateProps<T>) {
  const [value, setValue] = useState(initial);
  return children(value, setValue);
}
