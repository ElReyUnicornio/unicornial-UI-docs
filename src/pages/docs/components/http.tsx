import { Button, HttpError, get } from "unicornial-ui";
import ComponentDoc from "../../../components/docs/componentDoc";
import Example from "../../../components/docs/example";
import WithState from "../../../components/docs/withState";
import { Row } from "../ui";

export default function HttpPage() {
  return (
    <ComponentDoc
      name="HTTP"
      themed={false}
      importCode={`import { get, post, put, patch, del, HttpError } from "unicornial-ui";`}
      examples={
        <Example
          title="Request and errors"
          description="There is no backend here, so an error is the expected result."
          code={`try {
  const data = await get("/api/ping", { q: "demo" }, true);
} catch (error) {
  if (error instanceof HttpError) console.log(error.status);
}`}
          comparable={false}
        >
          {() => (
            <>
              <WithState initial="not sent">
                {(result, setResult) => (
                  <Row>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={async () => {
                        try {
                          await get("/api/ping", { q: "demo" }, true);
                          setResult("ok");
                        } catch (error) {
                          setResult(error instanceof HttpError ? `HttpError ${error.status}` : String(error));
                        }
                      }}
                    >
                      get("/api/ping")
                    </Button>
                    <span className="text-sm opacity-70">{result}</span>
                  </Row>
                )}
              </WithState>
            </>
          )}
        </Example>
      }
      api={[
        {
          title: "Functions",
          rows: [
            { name: "get", type: "<T>(route, data?, requireAuth?) => Promise<T>", description: "data becomes the query string." },
            { name: "post, put, patch", type: "<T>(route, data?, requireAuth?) => Promise<T>", description: "data is sent as JSON." },
            { name: "del", type: "<T>(route, data?, requireAuth?) => Promise<T>", description: "data becomes the query string." },
          ],
        },
        {
          title: "Arguments",
          rows: [
            { name: "route", type: "string", description: "Appended to env.apiUrl.", required: true },
            { name: "data", type: "object", description: "Query or body, depending on the method." },
            { name: "requireAuth", type: "boolean", description: "Sends the \"token\" item of localStorage as a Bearer token, if there is one.", default: "false" },
          ],
        },
        {
          title: "Errors",
          rows: [
            { name: "HttpError", type: "{ status: number; body: unknown }", description: "Thrown when the response status isn't OK." },
          ],
        },
      ]}
    />
  );
}
