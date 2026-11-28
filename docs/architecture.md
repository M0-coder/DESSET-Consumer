# Arquitectura

Monorepo por producto con compilación independiente por plataforma. Desktop: React, TypeScript estricto, Vite y CSS, recursos locales empaquetados mediante Tauri 2/Rust y WebView2 en Windows. No Next.js ni servidor de producción dentro del cliente. Android: Kotlin/Jetpack Compose. iOS: Swift/SwiftUI. No forzar reutilización de UI; compartir contratos versionados, tokens y estándares.

Interfaz -> lógica cliente -> adaptador API. El backend independiente es autoridad de identidad, pedidos, tarifas y pagos. Ninguna app accede directamente a la base de datos. DESSET Intelligence Core se integra a través del backend.

Estado: prototipo local Desktop; sin backend, proyectos móviles compilables ni release. Ver ADR-0001 y ADR-0002.
