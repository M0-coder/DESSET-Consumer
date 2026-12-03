# Integración de diseño DESSET Consumer Desktop

Estado: estructura técnica disponible; ningún diseño definitivo aprobado en este PR.

## Entrada por pantalla
El estudio de diseño entrega referencia visual/versionada (Figma, imagen o especificación), nombre de pantalla y aprobación del titular. Incluir dimensiones de referencia, redimensionamiento, tipografía/licencias, colores, iconos/activos propios y sus fuentes, estados (vacío, carga, error, sin conexión, deshabilitado), navegación y comportamiento de teclado. Distinguir decisiones aprobadas de pendientes. No usar referencias de competidores como activos de producción.

## Implementación
- `apps/desktop/web/App.tsx`: composición y navegación.
- `apps/desktop/web/components/AppShell.tsx`: estructura de escritorio; no fija identidad visual.
- `apps/desktop/web/components/PagePlaceholder.tsx`: contenido técnico temporal; sustituir por pantallas aprobadas.
- `apps/desktop/web/styles/tokens.css`: tokens provisionales de escritorio, no marca.
- `apps/desktop/web/styles.css`: reglas base; utilizar CSS local y componentes React tipados.
- `packages/design-system/`: fuente compartida de decisiones visuales aprobadas; no introducir framework UI adicional. Android/iOS aplicarán los mismos significados visuales con componentes nativos.

## Aceptación
Comparar implementación y referencia aprobada en 1366x768 y 1920x1080, con ventana reducida y DPI 100/125/150/200%. Revisar teclado, foco, contraste, texto largo, estados adversos y recursos locales. Registrar evidencia por SHA y discrepancias. Sin backend, mostrar placeholders honestos, sin pedidos/pagos ficticios como reales. No fusionar por similitud subjetiva sin aprobación.
