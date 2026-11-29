import { Search } from "flowbite-react-icons/outline";
import { docsNav } from "../../constants/docsNav";
import type { DocsNavSection } from "../../types/docs";
import RailButton from "./railButton";

type SidebarRailProps = {
  activePath: string;
  onSection: (section: DocsNavSection) => void;
  onSearch: () => void;
};

/** What the collapsed sidebar offers: search and one button per section. */
export default function SidebarRail({ activePath, onSection, onSearch }: SidebarRailProps) {
  return (
    <nav aria-label="Documentation sections" className="flex min-h-0 flex-col items-center gap-1 overflow-y-auto pt-1">
      <RailButton tooltip="Search" aria-label="Search the docs" onClick={onSearch}>
        <Search className="size-5" aria-hidden="true" />
      </RailButton>
      <span aria-hidden="true" className="my-1 w-6 border-t border-border" />
      {docsNav.map((section) => {
        const active = section.pages.some((page) => page.path === activePath);
        const Icon = section.icon;
        return (
          <RailButton
            key={section.title}
            tooltip={section.title}
            aria-label={`Show ${section.title} pages`}
            aria-current={active ? "true" : undefined}
            onClick={() => onSection(section)}
            style={active ? { backgroundColor: "color-mix(in srgb, var(--theme-primary) 18%, transparent)" } : undefined}
          >
            <Icon className="size-5" aria-hidden="true" />
          </RailButton>
        );
      })}
    </nav>
  );
}
