import { Drawer, useTheme } from "unicornial-ui";
import DocsNav from "./docsNav";

type MobileMenuProps = {
  activePath: string;
  search: string;
  onClose: () => void;
};

export default function MobileMenu({ activePath, search, onClose }: MobileMenuProps) {
  const { currentColors } = useTheme();
  return (
    // the library's overlay has no z-index, so this layer keeps it above the header (z-10)
    <div className="relative z-50">
      <Drawer
        title="Documentation"
        side="left"
        themeVariant="glass"
        className="mobile-menu"
        // nearly solid: the page must not read through the links
        style={{ backgroundColor: currentColors.background }}
        onClose={onClose}
      >
        <DocsNav activePath={activePath} search={search} onNavigate={onClose} />
      </Drawer>
    </div>
  );
}
