import type { SearchEntry } from "../types/search";
import { componentPages } from "./componentDocs";
import { docsNav } from "./docsNav";

const guides: Record<string, string> = {
  installation: "Add the package and wrap your app.",
  theme: "One config for colors, dark mode, text and runtime values.",
  styling: "Change how components look, one at a time or all at once.",
  "unicornial-inputs": "Form fields that keep their own value and validate themselves.",
  charts: "Not available yet.",
  components: "Every component, by category.",
};

const keywords: Record<string, string> = {
  components: "overview list index",
  installation: "install npm pnpm yarn ThemeProvider setup",
  theme: "useTheme dark mode colors surface setDarkMode setThemeVariant config apiUrl",
  styling: "themeVariant setThemeVariant glass solid useVariant css variables",
  "unicornial-inputs": "Form useForm useFormField Validate validation UnicornialInput UnicornialSelect",
  "components/radio": "RadioGroup",
  "components/sortable": "drag drop reorder order list handle",
  "components/toast": "showToast notification snackbar",
  "components/alert-dialog": "showAlert confirm",
  "components/modal": "showModal instantiate dialog",
  "components/drawer": "showDrawer panel",
  "components/tabs": "Tabs.Item",
  "components/accordion": "Accordion.Item collapse",
  "components/sidebar": "Sidebar.Header Sidebar.Button",
  "components/header": "Header.Logo Header.NavButton navbar",
  "components/footer": "Footer.Brand Footer.Column Footer.Link",
  "components/wireframe": "Wireframe.Block Wireframe.Row skeleton placeholder",
  "components/http": "get post put patch del HttpError fetch request",
  "components/responsive": "MobileOnly DesktopOnly orientation",
  "components/gestures": "swipe tap touch",
  "components/select": "combobox options",
  "components/date-picker": "calendar",
  "components/image-input": "upload drag drop",
  "components/file-input": "upload",
};

/** Every docs page, in the order of the sidebar. */
export const searchIndex: SearchEntry[] = docsNav.flatMap((section) =>
  section.pages.map((page) => ({
    path: page.path,
    label: page.label,
    section: section.title,
    description:
      componentPages.find((entry) => `components/${entry.slug}` === page.path)?.description ??
      guides[page.path] ??
      "",
    keywords: keywords[page.path] ?? "",
  })),
);
