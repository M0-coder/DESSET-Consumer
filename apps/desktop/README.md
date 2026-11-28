# Desktop (Windows primero)

Web local en `web/`; shell Tauri en `src-tauri/`. Previsualización web: desde raíz, ejecutar `python -m http.server 8080 --bind 127.0.0.1 --directory apps/desktop/web`. 

Para compilar el shell, instalar los requisitos oficiales de Tauri para Windows (Rust MSVC, herramientas C++ de Visual Studio, WebView2). Rust 1.99.1 y dependencias directas Tauri fijadas; generar y revisar Cargo.lock antes de aceptar builds reproducibles. Desde `apps/desktop/src-tauri`, la ruta de validación es `cargo check`, luego `cargo run` en Windows. No se han ejecutado aquí; pueden requerir ajustes de recursos/entorno. Bundle deshabilitado; icono técnico provisional de 32px (no marca), set multirresolución y firma pendientes. No se requiere Node para la interfaz estática. No usar URLs remotas como frontend.
