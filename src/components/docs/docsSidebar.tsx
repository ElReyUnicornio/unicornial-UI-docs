import { CloseSidebar, OpenSidebar } from "flowbite-react-icons/outline";
import { useRef, useState } from "react";
import { Sidebar } from "unicornial-ui";
import type { DocsNavSection } from "../../types/docs";
import DocsNav from "./docsNav";
import RailButton from "./railButton";
import SidebarRail from "./sidebarRail";

type DocsSidebarProps = {
  activePath: string;
  search: string;
  onSearch: () => void;
};

/** The desktop sidebar. Collapsed, it keeps search and a button for each section. */
export default function DocsSidebar({ activePath, search, onSearch }: DocsSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const label = collapsed ? "Expand sidebar" : "Collapse sidebar";
  const Icon = collapsed ? OpenSidebar : CloseSidebar;

  const showSection = (section: DocsNavSection) => {
    setCollapsed(false);
    // after the list is visible again
    requestAnimationFrame(() => {
      const box = list.current;
      const group = box?.querySelector<HTMLElement>(`[data-section="${section.title}"]`);
      if (!box || !group) return;
      box.scrollTop += group.getBoundingClientRect().top - box.getBoundingClientRect().top - 16;
      group.querySelector("a")?.focus({ preventScroll: true });
    });
  };

  return (
    // the glass look rounds the right side; the collapsed rail is square
    <Sidebar themeVariant="glass" collapsed={collapsed} style={collapsed ? { borderRadius: 0 } : undefined}>
      <div className={`flex shrink-0 ${collapsed ? "justify-center" : "justify-end"}`}>
        <RailButton
          tooltip={label}
          showTooltip={collapsed}
          aria-label={label}
          aria-expanded={!collapsed}
          // expanded there is no tooltip, so the browser's own hint stays
          title={collapsed ? undefined : label}
          onClick={() => setCollapsed(!collapsed)}
        >
          <Icon className="size-5" aria-hidden="true" />
        </RailButton>
      </div>
      {collapsed && <SidebarRail activePath={activePath} onSection={showSection} onSearch={onSearch} />}
      {/* hidden, not removed, so the list keeps its scroll position */}
      <div ref={list} className="nav-fade min-h-0 flex-1 overflow-y-auto" hidden={collapsed}>
        <DocsNav activePath={activePath} search={search} />
      </div>
    </Sidebar>
  );
}
