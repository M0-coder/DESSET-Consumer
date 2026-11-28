const pages = Object.freeze({
  home: Object.freeze({ title: "Inicio", description: "Interfaz inicial. No hay conexión con servicios comerciales." }),
  catalog: Object.freeze({ title: "Explorar", description: "Catálogo pendiente de integración." }),
  cart: Object.freeze({ title: "Carrito", description: "No se pueden realizar compras en esta versión." }),
  orders: Object.freeze({ title: "Pedidos", description: "No hay pedidos reales en esta versión." })
});
export function getPage(route) {
  return typeof route === "string" && Object.hasOwn(pages, route) ? pages[route] : pages.home;
}
