export const routes = ["home", "catalog", "cart", "orders"] as const;
export type Route = typeof routes[number];
type Page = Readonly<{ title: string; description: string }>;
const pages: Readonly<Record<Route, Page>> = Object.freeze({
  home: Object.freeze({ title: "Inicio", description: "Interfaz inicial. No hay conexión con servicios comerciales." }),
  catalog: Object.freeze({ title: "Explorar", description: "Catálogo pendiente de integración." }),
  cart: Object.freeze({ title: "Carrito", description: "No se pueden realizar compras en esta versión." }),
  orders: Object.freeze({ title: "Pedidos", description: "No hay pedidos reales en esta versión." })
});
export function getPage(route: unknown): Page {
  return typeof route === "string" && Object.hasOwn(pages, route) ? pages[route as Route] : pages.home;
}
