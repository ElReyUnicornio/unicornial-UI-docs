import { Button, showModal } from "unicornial-ui";

type ModalTriggerProps = {
  title?: string;
  content?: string;
  themeVariant?: string;
};

export default function ModalTrigger({ title = "Title", content = "Content", themeVariant }: ModalTriggerProps) {
  return (
    <Button
      type="button"
      themeVariant={themeVariant}
      onClick={() => showModal(title, <p>{content}</p>, undefined, themeVariant)}
    >
      Open modal
    </Button>
  );
}
