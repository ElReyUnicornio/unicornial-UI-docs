import { useRef, useState } from "react";
import { Button, Tooltip, type TooltipPosition } from "unicornial-ui";

type TooltipDemoProps = {
  position?: TooltipPosition;
  arrow?: boolean;
  text?: string;
  themeVariant?: string;
};

/** A button that opens its tooltip on hover and focus. */
export default function TooltipDemo({ position = "top", arrow = true, text, themeVariant }: TooltipDemoProps) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        ref={anchor}
        type="button"
        variant="secondary"
        size="sm"
        themeVariant={themeVariant}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        {position}
      </Button>
      <Tooltip anchorRef={anchor} position={position} arrow={arrow} open={open} themeVariant={themeVariant}>
        {text ?? `Tooltip on the ${position}`}
      </Tooltip>
    </>
  );
}
