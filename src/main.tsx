import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "unicornial-ui";
import { Analytics } from "@vercel/analytics/react";
import { Landing } from "./pages/Landing";
import DocsSkeleton from "./components/skeletons/docsSkeleton";
import PreviewSkeleton from "./components/skeletons/previewSkeleton";
// after unicornial-ui, so the app's Tailwind utilities win over the library's
import "./index.css";

// the docs page is a separate chunk, so the landing doesn't download it
const Docs = lazy(() => import("./pages/Docs"));
// the playgrounds load this in a frame
const Preview = lazy(() => import("./pages/preview"));

/** `?mode=dark|light` wins; otherwise follow the system setting. */
function initialDark() {
  const mode = new URLSearchParams(window.location.search).get("mode");
  return mode ? mode === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider config={{ theme: { dark: { enabled: initialDark() } } }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/docs/:section?/:item?"
            element={
              <Suspense fallback={<DocsSkeleton />}>
                <Docs />
              </Suspense>
            }
          />
          <Route
            path="/preview/:slug"
            element={
              <Suspense fallback={<PreviewSkeleton />}>
                <Preview />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      {/* the playgrounds load /preview in a frame; those are not page views */}
      <Analytics
        beforeSend={(event) => (new URL(event.url).pathname.startsWith("/preview/") ? null : event)}
      />
    </ThemeProvider>
  </StrictMode>,
);
