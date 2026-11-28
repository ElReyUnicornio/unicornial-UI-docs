import type { SVGProps } from "react";

export default function GridMark({ color, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" {...props}>
      <path d="M3 0v12M9 0v12M0 3h12M0 9h12" stroke={color} strokeWidth="1" />
    </svg>
  );
}
