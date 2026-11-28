# DESSET Consumer

Aplicación de clientes de DESSET. Monorepo por producto; Desktop primero, Android después, iOS posteriormente. No es la web institucional ni el backend.

## Estado
- Desktop: interfaz web local inicial y configuración del contenedor Tauri 2; versiones directas fijadas; compilación nativa y lockfile pendientes.
- Android / iOS: estructura y límites documentados; proyectos nativos aún no inicializados.
- Backend: no conectado. No hay pedidos, pagos ni datos reales.
- Repositorio actualmente público: no introducir secretos, información de clientes ni activos reservados.

## Estructura
- `apps/desktop/`: interfaz web y contenedor Windows.
- `apps/android/`, `apps/ios/`: futuras aplicaciones nativas.
- `packages/contracts/`, `packages/design-system/`: contratos y lenguaje visual compartidos.
- `docs/`: arquitectura, alcance, seguridad, calidad y distribución.

## Comprobación inicial
Requiere Node.js 22. Ejecutar `node --test tests/*.test.mjs` desde la raíz (en PowerShell puede usarse `node --test tests/foundation.test.mjs`). No instala paquetes.
Para previsualizar la interfaz web: `python -m http.server 8080 --bind 127.0.0.1 --directory apps/desktop/web` y abrir http://127.0.0.1:8080. No equivale a ejecutar el binario de escritorio.

Ver [arquitectura](docs/architecture.md), [alcance](docs/product-scope.md), [calidad](docs/quality.md), [seguridad](SECURITY.md) y [contribución](CONTRIBUTING.md).
