import { Gestures } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";

export default function GesturesPage() {
  return (
    <ComponentDoc
      name="Gestures"
      themed={false}
      importCode={`import { Gestures } from "unicornial-ui";`}
      examples={
        <Example
          title="Try it"
          description="Tap, double tap or swipe inside the box."
          code={`const [last, setLast] = useState("none");

<Gestures onTap={() => setLast("tap")} onSwipeLeft={() => setLast("swipe left")}>
  Last gesture: {last}
</Gestures>`}
          comparable={false}
        >
          {() => (
            <>
              <WithState initial="none">
                {(last, setLast) => (
                  <Gestures
                    className="h-32 flex items-center justify-center rounded-md border border-dashed select-none"
                    onTap={() => setLast("tap")}
                    onDoubleTap={() => setLast("double tap")}
                    onSwipeLeft={() => setLast("swipe left")}
                    onSwipeRight={() => setLast("swipe right")}
                    onSwipeUp={() => setLast("swipe up")}
                    onSwipeDown={() => setLast("swipe down")}
                  >
                    Last gesture: <strong className="ml-1">{last}</strong>
                  </Gestures>
                )}
              </WithState>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Props",
          rows: [
            { name: "onTap, onDoubleTap", type: "() => void", description: "Taps." },
            { name: "onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown", type: "() => void", description: "Swipes." },
            { name: "swipeThreshold", type: "number", description: "Pixels a pointer must travel to count as a swipe.", default: "50" },
            { name: "doubleTapDelay", type: "number", description: "Milliseconds allowed between two taps.", default: "300" },
            { name: "tapMaxMove", type: "number", description: "Pixels a tap can move.", default: "10" },
            { name: "...", type: "div attributes", description: "Everything a native <div> accepts." },
          ],
        },
      ]}
    />
  );
}
