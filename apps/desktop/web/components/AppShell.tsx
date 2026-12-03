import { useLayoutEffect, useRef, type ReactNode } from "react";
import { getPage, routes, type Route } from "../navigation";

type Props = Readonly<{ route: Route; onNavigate: (route: Route) => void; children: ReactNode }>;
export function AppShell({ route, onNavigate, children }: Props) {
  const view = useRef<HTMLElement>(null);
  const previousRoute = useRef(route);
  useLayoutEffect(() => {
    if (previousRoute.current !== route) {
      previousRoute.current = route;
      view.current?.focus();
    }
  }, [route]);
  return <>
    <header><strong>DESSET</strong><span>Entorno de desarrollo</span></header>
    <nav aria-label="Navegación principal">
      {routes.map(item => <button key={item} type="button" aria-current={route === item ? "page" : undefined} onClick={() => onNavigate(item)}>{getPage(item).title}</button>)}
    </nav>
    <main ref={view} tabIndex={-1} aria-labelledby="view-title">{children}</main>
    <footer>Prototipo local · Sin operaciones reales</footer>
  </>;
}
