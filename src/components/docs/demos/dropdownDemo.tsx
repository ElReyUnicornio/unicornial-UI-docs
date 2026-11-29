import { useRef, useState } from "react";
import { Button, Dropdown, type Align, type Side } from "unicornial-ui";

type DropdownDemoProps = {
  position?: Side;
  align?: Align;
  matchWidth?: boolean;
  themeVariant?: string;
};

export default function DropdownDemo({ position, align, matchWidth, themeVariant }: DropdownDemoProps) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-center">
      <Button
        ref={anchor}
        type="button"
        variant="outline"
        themeVariant={themeVariant}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Options
      </Button>
      <Dropdown
        anchorRef={anchor}
        open={open}
        onClose={() => setOpen(false)}
        position={position}
        align={align}
        matchWidth={matchWidth}
        themeVariant={themeVariant}
      >
        <p className="p-3 text-sm">Panel content</p>
      </Dropdown>
    </div>
  );
}
