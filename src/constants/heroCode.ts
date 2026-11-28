export const heroCode = `import { ThemeProvider, Form,
  Button, Validate,
  UnicornialInput, UnicornialPassword
} from 'unicornial-ui'

<ThemeProvider>
  <Form initialValues={{}}
    onSubmit={save}>
    <UnicornialInput name="email"
      label="Email" themeVariant="glass"
      validator={Validate.regex(
        /^\\S+@\\S+\\.\\S+$/,
        "Use the format name@site.com")} />
    <UnicornialPassword name="password"
      label="Password" themeVariant="glass"
      validator={Validate.regex(
        /^.{6,}$/,
        "Use at least 6 characters")} />
    <Button type="submit"
      themeVariant="glass">
      Check fields
    </Button>
  </Form>
</ThemeProvider>`;
