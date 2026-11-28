import { useRef, useState } from "react";
import { getPage, routes, type Route } from "./navigation";
export function App() {
  const [route, setRoute] = useState<Route>("home");
  const view = useRef<HTMLElement>(null);
  const page = getPage(route);
  function navigate(next: Route) {
    setRoute(next);
    view.current?.focus();
  }
  return <>
    <header><strong>DESSET</strong><span>Entorno de desarrollo</span></header>
    <nav aria-label="Navegación principal">
      {routes.map(item => <button key={item} type="button" aria-current={route === item ? "page" : undefined} onClick={() => navigate(item)}>{getPage(item).title}</button>)}
    </nav>
    <main ref={view} tabIndex={-1} aria-labelledby="view-title">
      <h1 id="view-title">{page.title}</h1>
      <p>{page.description}</p>
    </main>
    <footer>Prototipo local · Sin operaciones reales</footer>
  </>;
}
