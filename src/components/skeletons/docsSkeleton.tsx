import { useTheme, Wireframe } from "unicornial-ui";

// the root is only a container here, so it drops its dashed frame
const bare = { border: 0, borderRadius: 0 };

/** Shown while the docs chunk loads; it follows the layout of the docs page. */
export default function DocsSkeleton() {
  const { currentColors } = useTheme();
  const line = `1px solid ${currentColors.border}`;

  return (
    <div
      role="status"
      className="h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: currentColors.background }}
    >
      <span className="sr-only">Loading docs…</span>
      <div aria-hidden="true" className="flex flex-1 min-h-0 flex-col motion-safe:animate-pulse">
        {/* header */}
        <Wireframe className="h-16 shrink-0 justify-center px-4 py-0" style={{ ...bare, borderBottom: line }}>
          <Wireframe.Row className="justify-between">
            <Wireframe.Block shape="text" width={140} height={18} />
            <Wireframe.Block shape="pill" tone="fill" width={160} />
          </Wireframe.Row>
        </Wireframe>

        <div className="flex flex-1 min-h-0">
          {/* sidebar: hidden at the same width where the docs switch to the menu */}
          <Wireframe className="w-60 shrink-0 max-[768px]:hidden" style={{ ...bare, borderRight: line }}>
            {["40%", "70%", "55%", "65%", "45%", "75%", "60%", "50%"].map((width) => (
              <Wireframe.Block key={width} shape="text" width={width} height={12} className="my-1.5" />
            ))}
          </Wireframe>

          {/* content */}
          <Wireframe className="mx-auto w-full min-w-0 max-w-5xl gap-5 p-4 sm:p-6" style={bare}>
            <Wireframe.Block shape="text" width="30%" height={24} />
            <Wireframe.Block shape="text" width="55%" />
            <Wireframe.Block tone="fill" height={220} className="shrink-0" />
            <Wireframe.Block shape="text" width="90%" />
            <Wireframe.Block shape="text" width="75%" />
            <Wireframe.Block height={120} className="shrink-0" />
          </Wireframe>

          {/* table of contents */}
          <Wireframe className="w-56 shrink-0 max-[1439px]:hidden" style={bare}>
            <Wireframe.Block shape="text" width="60%" height={12} />
            <Wireframe.Block shape="text" width="80%" />
            <Wireframe.Block shape="text" width="70%" />
            <Wireframe.Block shape="text" width="50%" />
          </Wireframe>
        </div>
      </div>
    </div>
  );
}
