import { useRef, useState, type ComponentProps } from "react";
import { Button, Tooltip } from "unicornial-ui";

type RailButtonProps = ComponentProps<typeof Button> & {
  /** Shown beside the button on hover and keyboard focus. */
  tooltip: string;
  /** Off when the button already has room to explain itself. */
  showTooltip?: boolean;
};

/** An icon-only button of the sidebar, with a tooltip that says what it is. */
export default function RailButton({ tooltip, showTooltip = true, onClick, ...props }: RailButtonProps) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        {...props}
        ref={anchor}
        type="button"
        variant="ghost"
        size="sm"
        themeVariant="glass"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={(event) => setOpen(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        onClick={(event) => {
          setOpen(false);
          onClick?.(event);
        }}
      />
      <Tooltip anchorRef={anchor} position="right" open={showTooltip && open} themeVariant="glass">
        {tooltip}
      </Tooltip>
    </>
  );
}
