import {
  AdjustmentsHorizontal,
  Bell,
  BookOpen,
  ClipboardList,
  Edit,
  Grid,
  Layers,
  MapPin,
  Tools,
} from "flowbite-react-icons/outline";
import { componentCategories } from "./componentDocs";
import type { DocsNavSection } from "../types/docs";

const categoryIcons: Record<string, DocsNavSection["icon"]> = {
  Fields: Edit,
  Controls: AdjustmentsHorizontal,
  Feedback: Bell,
  Overlays: Layers,
  Navigation: MapPin,
  Layout: Grid,
  Utilities: Tools,
};

export const docsNav: DocsNavSection[] = [
  {
    title: "Getting started",
    icon: BookOpen,
    pages: [
      { path: "installation", label: "Installation" },
      { path: "theme", label: "Theme" },
      { path: "styling", label: "Styling" },
      { path: "components", label: "All components" },
    ],
  },
  ...componentCategories.map((category) => ({
    title: category.title,
    icon: categoryIcons[category.title],
    pages: category.pages.map(({ slug, label }) => ({ path: `components/${slug}`, label })),
  })),
  {
    title: "Forms and data",
    icon: ClipboardList,
    pages: [
      { path: "unicornial-inputs", label: "Unicornial inputs" },
      { path: "charts", label: "Charts", badge: "Soon" },
    ],
  },
];
