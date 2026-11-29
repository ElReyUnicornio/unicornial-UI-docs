import { useTheme } from "unicornial-ui";
import type { ApiSection } from "../../types/docs";
import { slugify } from "../../utils/slugify";

/** Reference table. On narrow screens each row stacks, so nothing has to scroll sideways. */
export default function ApiTable({ title, rows }: ApiSection) {
  const { currentColors } = useTheme();
  const hasDefaults = rows.some((row) => row.default !== undefined);
  const cell = "px-3 py-2 align-top leading-6 max-sm:block max-sm:py-0.5";

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <h3 id={`api-${slugify(title)}`} data-toc="3" tabIndex={-1} className="scroll-mt-4 font-semibold">
        {title}
      </h3>
      <div className="overflow-hidden rounded-lg border" style={{ borderColor: currentColors.border }}>
        <table aria-label={title} className="w-full border-collapse text-left text-sm max-sm:block">
          <thead className="max-sm:sr-only">
            <tr className="bg-hover">
              <th scope="col" className="w-[22%] px-3 py-2 font-semibold">Name</th>
              <th scope="col" className="w-[28%] px-3 py-2 font-semibold">Type</th>
              {hasDefaults && <th scope="col" className="w-[14%] px-3 py-2 font-semibold">Default</th>}
              <th scope="col" className="px-3 py-2 font-semibold">Description</th>
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {rows.map((row) => (
              <tr key={row.name} className="border-t max-sm:block max-sm:py-2" style={{ borderColor: currentColors.border }}>
                <th scope="row" className={`${cell} break-words font-mono text-[13px] font-semibold`}>
                  {row.name}
                  {row.required && <span className="block font-sans text-xs font-normal opacity-75">required</span>}
                </th>
                <td className={`${cell} break-words font-mono text-[12.5px]`}>{row.type}</td>
                {hasDefaults && (
                  <td className={`${cell} break-words font-mono text-[12.5px]`}>
                    {row.default === undefined ? (
                      <span className="max-sm:hidden" aria-label="none">–</span>
                    ) : (
                      <>
                        <span className="font-sans opacity-75 sm:hidden">Default: </span>
                        {row.default}
                      </>
                    )}
                  </td>
                )}
                <td className={cell}>{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
