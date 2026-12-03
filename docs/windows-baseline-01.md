# DESSET-WINDOWS-BASELINE-01

Objetivo: probar la base Windows sin bloquear el diseño paralelo. No es autorización de publicación.

| Control | Evidencia requerida |
|---|---|
| Compilación | npm ci, tsc, Vite, Cargo.lock, cargo build --locked, SHA exacto |
| EXE interno | Hash SHA256, ZIP CI de retención limitada; debug sin firma |
| Ejecución | Windows 11 x64 interactivo, WebView2 Evergreen, ventana renderizada y navegación; registrar versión del OS/runtime |
| Instalación | NSIS de pruebas en VM limpia, detección/instalación WebView2, desinstalación; pendiente |
| Resiliencia | Cerrar/reabrir, red interrumpida, estado local no sensible cuando exista; no afirmar recuperación de pedidos inexistentes |
| Pantalla | 1366x768 y 1920x1080; 100/125/150/200% DPI, teclado, ventana reducida |
| Rendimiento | Equipo de referencia 8 GB RAM; estrés 4 GB. Medir CPU/RAM, arranque frío y latencia; objetivos <2s, 60 FPS y <100 ms no certificados |

ARM64 posterior; Windows 10 no prioritario. CI Windows 2022 no equivale a validación de Windows 11 real. Antes de distribución comercial: instalador firmado, actualización firmada y recuperación/rollback probado, privacidad, auditoría de dependencias, firma y reputación SmartScreen. No pedir desactivar protecciones. El backend será autoridad de pedidos, pagos e idempotencia. Ningún secreto en almacenamiento local sin revisión.

## Cierre
Registrar PASS/FAIL/NO EJECUTADO y evidencia por control. No confundir build con instalación. Este hito técnico no bloquea maquetas ni implementación visual aprobada.
