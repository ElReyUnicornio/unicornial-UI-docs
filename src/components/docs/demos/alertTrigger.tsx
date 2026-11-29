import { Button, showAlert, showToast, type AlertVariant } from "unicornial-ui";

type AlertTriggerProps = {
  type?: AlertVariant;
  message?: string;
  themeVariant?: string;
};

export default function AlertTrigger({ type = "warning", message = "Are you sure?", themeVariant }: AlertTriggerProps) {
  const answer = (text: string) => showToast(text, "info", undefined, undefined, themeVariant);
  return (
    <Button
      type="button"
      themeVariant={themeVariant}
      onClick={() =>
        showAlert(type, message, themeVariant)
          .onConfirm(() => answer("Confirmed"))
          .onReject(() => answer("Rejected"))
      }
    >
      Show alert
    </Button>
  );
}
