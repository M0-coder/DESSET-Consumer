# Arquitectura

Un repositorio por producto, compilaciones independientes por plataforma. Desktop: tecnologías web (HTML/CSS/JS en módulos ES) con Tauri 2 y WebView2 en Windows. Interfaz local empaquetada, no un sitio remoto en un wrapper. Android: Kotlin/Jetpack Compose; iOS: Swift/SwiftUI. Kotlin Multiplatform para lógica móvil solo si una necesidad de reutilización demostrable lo justifica; no forzar Compose en desktop. Las plataformas comparten contratos versionados, tokens visuales y criterios de negocio, no necesariamente código UI.

Dependencias: interfaz -> lógica cliente -> adaptadores API; el backend independiente es autoridad de pedidos, tarifas, identidad y pagos. Ninguna app accede directamente a la base de datos. DESSET Intelligence Core se integra a través del backend, no desde el cliente.

Estado inicial: sin backend, SDK móviles, datos reales o release. Separar paquetes cuando exista código real compartido. Ver ADR-0001.
