import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "unicornial-ui";

type NavItemProps = ComponentProps<typeof Link> & {
  active: boolean;
  badge?: string;
};

export default function NavItem({ active, badge, children, ...props }: NavItemProps) {
  const { currentColors } = useTheme();
  // mixed with the text color so it stays readable in light and dark
  const accent = "color-mix(in srgb, var(--theme-primary) 75%, var(--theme-text))";
  return (
    <Link
      {...props}
      aria-current={active ? "page" : undefined}
      className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[15px] opacity-80 hover:bg-hover hover:opacity-100 aria-[current=page]:font-semibold aria-[current=page]:opacity-100 focus-visible:outline-2 focus-visible:outline-violet-500"
      style={{
        color: active ? accent : currentColors.text,
        backgroundColor: active ? "color-mix(in srgb, var(--theme-primary) 14%, transparent)" : undefined,
      }}
    >
      {children}
      {badge && (
        <span
          className="rounded-md border px-1.5 text-xs leading-5"
          style={{
            color: currentColors.text,
            borderColor: "color-mix(in srgb, var(--theme-primary) 35%, transparent)",
            backgroundColor: "color-mix(in srgb, var(--theme-primary) 14%, transparent)",
          }}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}
