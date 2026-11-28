# Desktop (Windows primero)

React + TypeScript estricto + Vite en `web/`, recursos compilados en `dist/`, shell Tauri en `src-tauri/`. No se incluye servidor Next.js ni navegación remota. El diseño es un prototipo técnico hasta aprobación del estudio de producto.

Desde `apps/desktop`, con Node 22.12+: `npm ci`, `npm test`, `npm run build`, `npm run preview` para navegador local. El servidor Vite solo escucha en localhost y no es una prueba de WebView2.

Windows: instalar Rust MSVC, herramientas C++ de Visual Studio y WebView2 según https://v2.tauri.app/start/prerequisites/. Rust 1.99.1 y versiones directas Tauri fijadas. Tras construir frontend, con Cargo.lock versionado, desde `src-tauri`: `cargo build --locked --features custom-protocol`, luego ejecutar `target/debug/desset-consumer.exe` en Windows interactivo. No habilitar distribución hasta revisión de seguridad, firma e iconos. Bundle desactivado.

La CI genera un ZIP interno de pruebas con EXE debug y SHA256; no es instalador ni distribución comercial. La apariencia sigue provisional. Ver ../../docs/design-handoff.md y ../../docs/windows-baseline-01.md.
