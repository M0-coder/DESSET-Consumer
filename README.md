# DESSET Consumer

Monorepo de la aplicación de clientes. Windows primero, Android después, iOS posteriormente. No es la web institucional ni el backend.

- Desktop: React, TypeScript estricto, Vite, Tauri 2, Rust y WebView2. Interfaz provisional, sin operación real.
- Android/iOS: estructura reservada, sin proyecto compilable.
- Contratos y diseño compartidos en `packages/`.
- Repositorio público: no introducir secretos, datos reales o activos reservados.

## Desarrollo Desktop
Node 22 (>=22.12), npm y requisitos oficiales de Tauri para Windows. Desde `apps/desktop`: `npm ci`, `npm test`, `npm run build`. Los lockfiles npm y Cargo se conservan en Git; la CI exige instalaciones bloqueadas. Para previsualizar en navegador: `npm run preview` después del build. Para compilar Windows: ver [Desktop](apps/desktop/README.md).

Ver [arquitectura](docs/architecture.md), [alcance](docs/product-scope.md), [calidad](docs/quality.md), [seguridad](SECURITY.md) y [contribución](CONTRIBUTING.md).

Entrega de diseño: [protocolo de integración](docs/design-handoff.md). Validación Windows: [BASELINE-01](docs/windows-baseline-01.md).
