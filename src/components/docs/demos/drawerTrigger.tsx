import { Button, showDrawer, type DrawerSide } from "unicornial-ui";

type DrawerTriggerProps = {
  title?: string;
  content?: string;
  side?: DrawerSide;
  themeVariant?: string;
};

export default function DrawerTrigger({ title = "Title", content = "Content", side = "right", themeVariant }: DrawerTriggerProps) {
  return (
    <Button
      type="button"
      themeVariant={themeVariant}
      onClick={() => showDrawer(title, <p>{content}</p>, undefined, themeVariant, side)}
    >
      Open drawer
    </Button>
  );
}
