import { Wireframe } from "unicornial-ui";

/** Shown inside the playground frame while the preview chunk loads. */
export default function PreviewSkeleton() {
  return (
    <div role="status" className="preview-loading">
      <span className="sr-only">Loading preview…</span>
      <Wireframe aria-hidden="true" className="mx-auto max-w-sm motion-safe:animate-pulse">
        <Wireframe.Block shape="text" width="40%" height={14} />
        <Wireframe.Block />
        <Wireframe.Block />
        <Wireframe.Row>
          <Wireframe.Block shape="pill" tone="fill" width={88} />
          <Wireframe.Block shape="pill" width={72} />
        </Wireframe.Row>
      </Wireframe>
    </div>
  );
}
