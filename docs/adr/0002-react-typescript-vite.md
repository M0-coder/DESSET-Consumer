# ADR-0002 — Frontend comercial Desktop

Decisión: React + TypeScript estricto + Vite sobre Tauri 2 y Rust; sustituye solo la interfaz vanilla del ADR-0001. Se conservan WebView2, recursos locales, CSP, permisos mínimos y módulos móviles independientes.

Justificación: componentes mantenibles, tipado verificable y compilación de recursos estáticos. No adoptar Next.js/SSR, librerías de estado o UI, ni introducir plugins nativos sin necesidad. React no garantiza mejor rendimiento; medir arranque, memoria, FPS e interacción con equipo de referencia. El diseño provisional no sustituye la maqueta aprobada.

Referencias: https://v2.tauri.app/start/frontend/vite/ ; https://react.dev/ ; https://vite.dev/ ; https://www.typescriptlang.org/ .
