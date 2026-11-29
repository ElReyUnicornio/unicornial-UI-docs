import { Button, showToast, type ToastColor } from "unicornial-ui";

type ToastTriggerProps = {
  message?: string;
  color?: ToastColor;
  duration?: number;
  themeVariant?: string;
};

export default function ToastTrigger({ message = "Saved", color = "info", duration, themeVariant }: ToastTriggerProps) {
  return (
    <Button
      type="button"
      themeVariant={themeVariant}
      onClick={() => showToast(message, color, undefined, duration, themeVariant)}
    >
      Show toast
    </Button>
  );
}
