import { Link, useLocation } from "react-router-dom";
import { componentCategories } from "../../constants/componentDocs";
import { Block } from "./ui";

/** Every component, by category, with what each one is for. */
export default function ComponentsIndex() {
  const { search } = useLocation();
  return (
    <>
      {componentCategories.map((category) => (
        <Block key={category.title} title={category.title}>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {category.pages.map((page) => (
              <li key={page.slug} className="border-t border-border">
                <Link
                  to={{ pathname: `/docs/components/${page.slug}`, search }}
                  className="flex h-full flex-col gap-1 rounded-md px-2 py-3 hover:bg-hover focus-visible:outline-2 focus-visible:outline-violet-500"
                >
                  <span className="font-semibold">{page.label}</span>
                  <span className="text-sm leading-6 opacity-75">{page.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Block>
      ))}
    </>
  );
}
