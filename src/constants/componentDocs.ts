import type { ComponentCategory } from "../types/docs";
import InputPage from "../pages/docs/components/input";
import PasswordPage from "../pages/docs/components/password";
import TextAreaPage from "../pages/docs/components/textArea";
import SelectPage from "../pages/docs/components/select";
import DatePickerPage from "../pages/docs/components/datePicker";
import ColorPickerPage from "../pages/docs/components/colorPicker";
import FileInputPage from "../pages/docs/components/fileInput";
import ImageInputPage from "../pages/docs/components/imageInput";
import ButtonPage from "../pages/docs/components/button";
import SwitchPage from "../pages/docs/components/switch";
import RadioPage from "../pages/docs/components/radio";
import SliderPage from "../pages/docs/components/slider";
import SpinnerPage from "../pages/docs/components/spinner";
import ProgressBarPage from "../pages/docs/components/progressBar";
import SortablePage from "../pages/docs/components/sortable";
import AlertPage from "../pages/docs/components/alert";
import ToastPage from "../pages/docs/components/toast";
import AlertDialogPage from "../pages/docs/components/alertDialog";
import ModalPage from "../pages/docs/components/modal";
import DrawerPage from "../pages/docs/components/drawer";
import TooltipPage from "../pages/docs/components/tooltip";
import DropdownPage from "../pages/docs/components/dropdown";
import TabsPage from "../pages/docs/components/tabs";
import AccordionPage from "../pages/docs/components/accordion";
import SidebarPage from "../pages/docs/components/sidebar";
import HeaderPage from "../pages/docs/components/header";
import FooterPage from "../pages/docs/components/footer";
import SurfacePage from "../pages/docs/components/surface";
import SeparatorPage from "../pages/docs/components/separator";
import BackgroundPage from "../pages/docs/components/background";
import WireframePage from "../pages/docs/components/wireframe";
import GesturesPage from "../pages/docs/components/gestures";
import HttpPage from "../pages/docs/components/http";
import ResponsivePage from "../pages/docs/components/responsive";

/** Every component page, in the order of the sidebar. */
export const componentCategories: ComponentCategory[] = [
  {
    title: "Fields",
    pages: [
      { slug: "input", label: "Input", description: "A one-line text field with a label.", Page: InputPage },
      { slug: "password", label: "Password", description: "A password field with a button to show or hide it.", Page: PasswordPage },
      { slug: "text-area", label: "TextArea", description: "For text that needs several lines.", Page: TextAreaPage },
      { slug: "select", label: "Select", description: "One choice from a list. For a handful of visible options, use Radio.", Page: SelectPage },
      { slug: "date-picker", label: "DatePicker", description: "Pick a day from a calendar. The value is always YYYY-MM-DD.", Page: DatePickerPage },
      { slug: "color-picker", label: "ColorPicker", description: "Pick a color. The value is always a hex code.", Page: ColorPickerPage },
      { slug: "file-input", label: "FileInput", description: "Choose one or more files. For a single image with a preview, use ImageInput.", Page: FileInputPage },
      { slug: "image-input", label: "ImageInput", description: "Drag and drop one image and see it before sending it.", Page: ImageInputPage },
    ],
  },
  {
    title: "Controls",
    pages: [
      { slug: "button", label: "Button", description: "Starts an action. Four levels of emphasis and three sizes.", Page: ButtonPage },
      { slug: "switch", label: "Switch", description: "A setting that is on or off and applies right away.", Page: SwitchPage },
      { slug: "radio", label: "Radio", description: "One choice among a few options that should all stay visible.", Page: RadioPage },
      { slug: "slider", label: "Slider", description: "A number from a range, when the exact value matters less than the position.", Page: SliderPage },
      { slug: "spinner", label: "Spinner", description: "An exact number, typed or stepped with buttons.", Page: SpinnerPage },
      { slug: "progress-bar", label: "ProgressBar", description: "How far a task has gone, or that it is still running.", Page: ProgressBarPage },
      { slug: "sortable", label: "Sortable", description: "A list people reorder by dragging, or with the keyboard.", Page: SortablePage },
    ],
  },
  {
    title: "Feedback",
    pages: [
      { slug: "alert", label: "Alert", description: "A message that stays in the page, next to what it is about.", Page: AlertPage },
      { slug: "toast", label: "Toast", description: "A short notification that goes away on its own. Call showToast() from anywhere.", Page: ToastPage },
      { slug: "alert-dialog", label: "Alert dialog", description: "Ask for confirmation before continuing. showAlert() returns a promise.", Page: AlertDialogPage },
    ],
  },
  {
    title: "Overlays",
    pages: [
      { slug: "modal", label: "Modal", description: "A dialog that takes over until it is closed. Open it with showModal() or render it.", Page: ModalPage },
      { slug: "drawer", label: "Drawer", description: "A panel from one edge, for details or navigation that keep the page in context.", Page: DrawerPage },
      { slug: "tooltip", label: "Tooltip", description: "A short hint that explains the element it points to.", Page: TooltipPage },
      { slug: "dropdown", label: "Dropdown", description: "A floating panel with any content, anchored to a trigger.", Page: DropdownPage },
    ],
  },
  {
    title: "Navigation",
    pages: [
      { slug: "tabs", label: "Tabs", description: "Switch between views that share the same place on the page.", Page: TabsPage },
      { slug: "accordion", label: "Accordion", description: "Sections that open and close, for content people scan by title.", Page: AccordionPage },
      { slug: "sidebar", label: "Sidebar", description: "Side navigation that can collapse to icons.", Page: SidebarPage },
    ],
  },
  {
    title: "Layout",
    pages: [
      { slug: "header", label: "Header", description: "The top bar of a page: logo and main links.", Page: HeaderPage },
      { slug: "footer", label: "Footer", description: "The end of a page: brand and link columns.", Page: FooterPage },
      { slug: "surface", label: "Surface", description: "A card that follows the theme, to group related content.", Page: SurfacePage },
      { slug: "separator", label: "Separator", description: "A line or dot between groups of content.", Page: SeparatorPage },
      { slug: "background", label: "Background", description: "A decorative pattern behind a section.", Page: BackgroundPage },
      { slug: "wireframe", label: "Wireframe", description: "Placeholder shapes to sketch a layout before it exists.", Page: WireframePage },
    ],
  },
  {
    title: "Utilities",
    pages: [
      { slug: "gestures", label: "Gestures", description: "React to taps and swipes on any element.", Page: GesturesPage },
      { slug: "http", label: "HTTP", description: "Request helpers that use env.apiUrl and throw on error responses.", Page: HttpPage },
      { slug: "responsive", label: "MobileOnly, DesktopOnly", description: "Render content by screen orientation, not by width.", Page: ResponsivePage },
    ],
  },
];

export const componentPages = componentCategories.flatMap((category) => category.pages);

/** The old pages grouped several components; their links open the first one. */
export const movedComponents: Record<string, string> = {
  buttons: "button",
  fields: "input",
  controls: "switch",
  feedback: "alert",
  overlays: "modal",
  navigation: "tabs",
  layout: "header",
  interaction: "gestures",
};
