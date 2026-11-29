import { Button } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";
import { Row } from "../ui";

const variants = ["primary", "secondary", "outline", "ghost"] as const;
const sizes = ["sm", "md", "lg"] as const;

export default function ButtonPage() {
  return (
    <ComponentDoc
      name="Button"
      importCode={`import { Button } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          snippet={{ omit: { variant: "primary", size: "md" } }}
          component={Button}
          name="Button"
          controls={{
            variant: { type: "select", options: variants },
            size: { type: "select", options: sizes },
            disabled: { type: "boolean" },
            children: { type: "text" },
          }}
          defaults={{ variant: "primary", size: "md", children: "Save" }}
        />
      }
      examples={
        <>
          <Example
            title="Variants"
            code={`<Button variant="primary">primary</Button>
<Button variant="secondary">secondary</Button>
<Button variant="outline">outline</Button>
<Button variant="ghost">ghost</Button>`}
          >
            {(look) => (
              <>
                <Row>
                  {variants.map((variant) => (
                    <Button key={variant} variant={variant} themeVariant={look}>
                      {variant}
                    </Button>
                  ))}
                </Row>
              </>
            )}
          </Example>
          <Example
            title="Sizes"
            code={`<Button size="sm">Size sm</Button>
<Button size="md">Size md</Button>
<Button size="lg">Size lg</Button>`}
          >
            {(look) => (
              <>
                <Row>
                  {sizes.map((size) => (
                    <Button key={size} size={size} themeVariant={look}>
                      Size {size}
                    </Button>
                  ))}
                </Row>
              </>
            )}
          </Example>
          <Example title="Disabled" code={`<Button disabled>Disabled</Button>`}>
            {(look) => (
              <>
                <Row>
                  <Button themeVariant={look} disabled>
                    Disabled
                  </Button>
                </Row>
              </>
            )}
          </Example>
        </>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "variant", type: "\"primary\" | \"secondary\" | \"outline\" | \"ghost\"", description: "Emphasis of the action.", default: "\"primary\"" },
            { name: "size", type: "\"sm\" | \"md\" | \"lg\"", description: "Height and padding.", default: "\"md\"" },
            { name: "...", type: "button attributes", description: "Everything a native <button> accepts." },
          ],
        },
      ]}
    />
  );
}
