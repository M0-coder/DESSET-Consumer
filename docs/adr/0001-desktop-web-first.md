# ADR-0001 — Desktop web-first

Estado: decisión inicial de arquitectura; implementación nativa aún no validada.
Contexto: Windows es la primera plataforma y la interfaz debe usar tecnología web.
Decisión: Tauri 2, WebView2 y recursos web locales. HTML/CSS/JS sin dependencias de frontend inicialmente. Adoptar TypeScript y un bundler/framework solo con una necesidad y un lockfile verificado.
Alternativas: Electron (Chromium incluido; mayor responsabilidad de actualización y tamaño a medir), PWA (instalación dependiente del navegador; posible alternativa futura), Compose Desktop (no satisface la preferencia web).
Consecuencias: se necesita Rust, MSVC, WebView2 y validación de empaquetado; no asumir superioridad de rendimiento sin benchmark. Android/iOS conservan libertad nativa.
Referencias:
- https://v2.tauri.app/develop/
- https://v2.tauri.app/security/capabilities/
- https://v2.tauri.app/reference/config/
- https://www.electronjs.org/docs/latest/why-electron
- https://help.netflix.com/en/node/23931 (requiere Edge en Windows; no demuestra que use Tauri).
