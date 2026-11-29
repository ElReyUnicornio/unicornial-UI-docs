import { Header } from "unicornial-ui";
import Logo from "../../../assets/logo.svg";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import Playground from "../../../components/playground/playground";
import { toJsx } from "../../../utils/toJsx";

export default function HeaderPage() {
  return (
    <ComponentDoc
      name="Header"
      importCode={`import { Header } from "unicornial-ui";`}
      playground={
        <Playground
          looks
          component={Header}
          name="Header"
          previewWidth={440}
          controls={{ variant: { type: "select", options: ["default", "blur"] } }}
          defaults={{ variant: "default" }}
          render={(props) => (
            // the header is absolute, so the preview gives it a positioned box
            <div className="relative h-24 overflow-hidden rounded-md border border-border">
              <Header {...props} className="px-4 sm:px-4">
                <Header.Logo src={Logo} alt="" title="Acme" />
              </Header>
            </div>
          )}
          code={(props) =>
            toJsx("Header", props).replace(
              / ?\/>$/,
              `>\n  <Header.Logo src={logo} alt="" title="Acme" />\n</Header>`,
            )
          }
        />
      }
      examples={
        <Example
          title="Logo and links"
          code={`<Header behaviour="sticky">
  <Header.Logo src={logo} alt="" title="Acme" />
  <Header.NavButton as={Link} to="/pricing">Pricing</Header.NavButton>
</Header>`}
        >
          {(look) => (
            <>
              <div className="relative h-24 overflow-hidden rounded-md border border-border">
                <Header themeVariant={look} className="px-4 sm:px-4">
                  <Header.Logo src={Logo} alt="" title="Acme" />
                  <Header.NavButton href="#main" onClick={(event) => event.preventDefault()} className="ml-auto">
                    Pricing
                  </Header.NavButton>
                </Header>
              </div>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Header",
          rows: [
            { name: "behaviour", type: "\"default\" | \"sticky\" | \"hide\"", description: "How it reacts to scrolling. It is positioned, so add top padding below it.", default: "\"default\"" },
            { name: "variant", type: "\"default\" | \"blur\"", description: "Adds a blurred background.", default: "\"default\"" },
          ],
        },
        {
          title: "Header.Logo",
          rows: [
            { name: "src", type: "string", description: "Logo image." },
            { name: "darkSrc", type: "string", description: "Logo for dark mode." },
            { name: "alt", type: "string", description: "Alternative text.", default: "\"\"" },
            { name: "title", type: "string", description: "Name next to the logo.", default: "\"\"" },
            { name: "titleAs", type: "ElementType", description: "Element that wraps the title.", default: "\"span\"" },
          ],
        },
        {
          title: "Header.NavButton",
          rows: [
            { name: "href", type: "string", description: "Destination of a plain link." },
            { name: "as, to", type: "ElementType, string", description: "Use a router link instead." },
          ],
        },
      ]}
    />
  );
}
