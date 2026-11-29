import { ArrowLeft, ArrowRight } from "flowbite-react-icons/outline";
import { Link } from "react-router-dom";
import { searchIndex } from "../../constants/searchIndex";

/** Previous and next page, in sidebar order. */
export default function Pager({ activePath, search }: { activePath: string; search: string }) {
  const index = searchIndex.findIndex((entry) => entry.path === activePath);
  const previous = searchIndex[index - 1];
  const next = searchIndex[index + 1];
  const link =
    "flex min-w-0 flex-col gap-1 rounded-xl border border-border p-4 hover:bg-hover focus-visible:outline-2 focus-visible:outline-violet-500";

  return (
    <nav aria-label="Previous and next page" className="mt-10 grid grid-cols-2 gap-3">
      {previous && (
        <Link to={{ pathname: `/docs/${previous.path}`, search }} className={link}>
          <span className="flex items-center gap-1.5 text-xs opacity-75">
            <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
          </span>
          <span className="font-semibold">{previous.label}</span>
        </Link>
      )}
      {next && (
        <Link to={{ pathname: `/docs/${next.path}`, search }} className={`${link} col-start-2 items-end text-right`}>
          <span className="flex items-center gap-1.5 text-xs opacity-75">
            Next <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
          <span className="font-semibold">{next.label}</span>
        </Link>
      )}
    </nav>
  );
}
