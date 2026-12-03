import type { getPage } from "../navigation";
export function PagePlaceholder({ page }: Readonly<{ page: ReturnType<typeof getPage> }>) {
  return <><h1 id="view-title">{page.title}</h1><p>{page.description}</p></>;
}
