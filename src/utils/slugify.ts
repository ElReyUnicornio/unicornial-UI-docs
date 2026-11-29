/** "Accordion.Item" -> "accordion-item", for heading ids. */
export const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
