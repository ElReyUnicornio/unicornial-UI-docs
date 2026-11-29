import { Footer } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";

export default function FooterPage() {
  return (
    <ComponentDoc
      name="Footer"
      importCode={`import { Footer } from "unicornial-ui";`}
      examples={
        <Example
          title="Brand and columns"
          code={`<Footer>
  <Footer.Brand title="Acme">Short description.</Footer.Brand>
  <Footer.Column title="Product">
    <Footer.Link as={Link} to="/docs">Docs</Footer.Link>
  </Footer.Column>
</Footer>`}
        >
          {(look) => (
            <>
              <Footer themeVariant={look} className="px-5 sm:px-5 py-5 gap-6">
                <Footer.Brand title="Acme">Short description.</Footer.Brand>
                <Footer.Column title="Product">
                  <Footer.Link href="#main" onClick={(event) => event.preventDefault()}>
                    Docs
                  </Footer.Link>
                  <Footer.Link href="#main" onClick={(event) => event.preventDefault()}>
                    Pricing
                  </Footer.Link>
                </Footer.Column>
              </Footer>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Footer.Brand",
          rows: [
            { name: "logo", type: "string", description: "Image URL." },
            { name: "title", type: "ReactNode", description: "Name." },
            { name: "children", type: "ReactNode", description: "Short text under the name." },
          ],
        },
        {
          title: "Footer.Column",
          rows: [
            { name: "title", type: "ReactNode", description: "Heading of the link list." },
          ],
        },
        {
          title: "Footer.Link",
          rows: [
            { name: "href", type: "string", description: "Destination of a plain link." },
            { name: "as, to", type: "ElementType, string", description: "Use a router link instead." },
          ],
        },
      ]}
    />
  );
}
