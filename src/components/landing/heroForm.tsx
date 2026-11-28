import { Button, Form, UnicornialInput, UnicornialPassword, Validate, showToast } from "unicornial-ui";

/** The form from the code panel, running. Custom messages keep the demo in English. */
export default function HeroForm() {
  return (
    <Form
      initialValues={{}}
      onSubmit={(_values, hasErrors) =>
        hasErrors
          ? showToast("Check the highlighted fields.", "error", undefined, undefined, "glass")
          : showToast(
              "Both fields are valid. This demo sends nothing.",
              "success",
              undefined,
              undefined,
              "glass",
            )
      }
    >
      <div className="flex flex-col gap-3">
        <UnicornialInput
          name="email"
          label="Email"
          placeholder="you@example.com"
          themeVariant="glass"
          validator={Validate.regex(/^\S+@\S+\.\S+$/, "Use the format name@site.com")}
        />
        <UnicornialPassword
          name="password"
          label="Password"
          placeholder="At least 6 characters"
          themeVariant="glass"
          validator={Validate.regex(/^.{6,}$/, "Use at least 6 characters")}
        />
        <div>
          <Button size="sm" themeVariant="glass" type="submit">
            Check fields
          </Button>
        </div>
      </div>
    </Form>
  );
}
