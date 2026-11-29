import { DesktopOnly, MobileOnly } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";

export default function ResponsivePage() {
  return (
    <ComponentDoc
      name="MobileOnly and DesktopOnly"
      themed={false}
      importCode={`import { DesktopOnly, MobileOnly } from "unicornial-ui";`}
      examples={
        <Example
          title="By orientation"
          description="They follow portrait or landscape, not the width."
          code={`<MobileOnly>Portrait view</MobileOnly>
<DesktopOnly>Landscape view</DesktopOnly>`}
          comparable={false}
        >
          {() => (
            <>
              <MobileOnly>Portrait view</MobileOnly>
              <DesktopOnly>Landscape view</DesktopOnly>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "MobileOnly and DesktopOnly",
          rows: [
            { name: "children", type: "ReactNode", description: "MobileOnly renders them in portrait orientation, DesktopOnly otherwise.", required: true },
          ],
        },
      ]}
    />
  );
}
