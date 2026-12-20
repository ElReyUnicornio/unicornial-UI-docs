import { useState } from "react";
import { DotsVertical } from "flowbite-react-icons/outline";
import { Sortable, Surface } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";

type Item = { id: string; name: string };

const initialItems: Item[] = [
  { id: "a", name: "Tacos" },
  { id: "b", name: "Burritos" },
  { id: "c", name: "Quesadillas" },
  { id: "d", name: "Drinks" },
];

/** A list with its own order, so each preview can be reordered on its own. */
function SortableList({ look, direction = "vertical" }: { look?: string; direction?: "vertical" | "horizontal" }) {
  const [items, setItems] = useState(initialItems);
  const vertical = direction === "vertical";

  return (
    <div className="flex flex-col gap-2">
      <Sortable
        className={vertical ? "gap-2" : "flex-wrap gap-2"}
        direction={direction}
        items={items}
        getId={(item) => item.id}
        getLabel={(item) => item.name}
        onReorder={(ids) => setItems(ids.map((id) => items.find((item) => item.id === id)!))}
        renderItem={(item, { handleProps, dragging }) => (
          <Surface
            themeVariant={look}
            className={`flex items-center gap-2 p-2 ${dragging ? "shadow-lg" : ""}`}
          >
            <span
              {...handleProps}
              className="rounded p-1 opacity-60 hover:opacity-100 focus-visible:outline-2"
            >
              <DotsVertical aria-hidden className="size-4" />
            </span>
            <span className="pr-2 text-sm">{item.name}</span>
          </Surface>
        )}
      />
      <p className="text-xs opacity-70">Order: {items.map((item) => item.name).join(", ")}</p>
    </div>
  );
}

export default function SortablePage() {
  return (
    <ComponentDoc
      name="Sortable"
      themed={false}
      importCode={`import { Sortable } from "unicornial-ui";`}
      examples={
        <>
          <Example
            title="Reorder a list"
            description="Drag the handle with a mouse, a finger or a pen. With the keyboard, focus it, press space, move it with the arrows and press space again."
            code={`const [items, setItems] = useState(categories);

<Sortable
  items={items}
  getId={(item) => item.id}
  getLabel={(item) => item.name}
  onReorder={(ids) => setItems(ids.map((id) => items.find((item) => item.id === id)!))}
  renderItem={(item, { handleProps, dragging }) => (
    <Surface className={dragging ? "shadow-lg" : ""}>
      <span {...handleProps}>⠿</span>
      {item.name}
    </Surface>
  )}
/>`}
          >
            {(look) => <SortableList look={look} />}
          </Example>
          <Example
            title="Horizontal"
            description={`With direction="horizontal" the arrow keys are left and right.`}
            code={`<Sortable
  direction="horizontal"
  className="gap-2"
  items={items}
  getId={(item) => item.id}
  onReorder={saveOrder}
  renderItem={(item, { handleProps }) => (
    <span {...handleProps}>{item.name}</span>
  )}
/>`}
          >
            {(look) => <SortableList look={look} direction="horizontal" />}
          </Example>
          <Example
            title="Translate the announcements"
            description="Screen readers hear every move. The texts are in English; replace any of them with messages."
            code={`<Sortable
  items={items}
  getId={(item) => item.id}
  getLabel={(item) => item.name}
  onReorder={saveOrder}
  renderItem={renderItem}
  messages={{
    instructions: "Pulsa espacio para levantar, flechas para mover y espacio para soltar.",
    lifted: (label, position, total) => \`\${label} levantado, posición \${position} de \${total}.\`,
    moved: (label, position, total) => \`\${label} en la posición \${position} de \${total}.\`,
    dropped: (label, position, total) => \`\${label} soltado en la posición \${position} de \${total}.\`,
    canceled: (label) => \`Se canceló el movimiento de \${label}.\`,
  }}
/>`}
          />
        </>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "items", type: "T[]", required: true, description: "The items, in their current order." },
            { name: "getId", type: "(item: T) => string", required: true, description: "A unique, stable id for each item." },
            { name: "renderItem", type: "(item: T, state) => ReactNode", required: true, description: "Renders one item. state has index, dragging and handleProps." },
            { name: "onReorder", type: "(ids: string[]) => void", required: true, description: "Receives the ids in the new order. Runs on drop, and only if the order changed." },
            { name: "getLabel", type: "(item: T) => string", description: "Name screen readers use for the item. Defaults to its id." },
            { name: "direction", type: "\"vertical\" | \"horizontal\"", description: "Axis of the list and of the arrow keys.", default: "\"vertical\"" },
            { name: "disabled", type: "boolean", description: "Turns off dragging and takes the handles out of the tab order.", default: "false" },
            { name: "messages", type: "Partial<SortableMessages>", description: "Screen reader texts: instructions, lifted, moved, dropped and canceled." },
            { name: "className, style", type: "string, CSSProperties", description: "For the list, a flex column or row. Add the gap here." },
            { name: "itemClassName", type: "string", description: "For the wrapper of each item." },
          ],
        },
        {
          title: "renderItem state",
          rows: [
            { name: "handleProps", type: "SortableHandleProps", description: "Spread it on what the user grabs: a handle or the whole row. It sets touch-action: none so the page doesn't scroll while dragging." },
            { name: "dragging", type: "boolean", description: "True while the item is dragged or lifted with the keyboard." },
            { name: "index", type: "number", description: "Position of the item." },
          ],
        },
      ]}
    />
  );
}
