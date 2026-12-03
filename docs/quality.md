# Calidad y evidencia

La CI exige npm ci y cargo --locked con ambos lockfiles versionados. Distinguir resolución bloqueada de reproducibilidad binaria bit a bit; esta última no se ha acreditado. Un build nativo no equivale a ejecución interactiva.

| Dimensión | Criterio |
|---|---|
| Arquitectura | Límites por plataforma y contratos |
| Compilación | npm ci + Vite; cargo build --locked --features custom-protocol en Windows |
| Unitarias | Navegación y casos negativos; ampliar con funcionalidad real |
| Instrumentadas/UI | WebView2 en Windows interactivo; móviles al activarlos |
| Cobertura | Medir por módulo, sin cifras inventadas |
| Estático | TypeScript estricto; lint y Clippy según alcance |
| CI | SHA exacto, permisos mínimos, logs, sin publicar |
| Seguridad | CSP, capacidades mínimas, revisión dependencias y SBOM antes de release |
| Reproducibilidad | Lockfiles revisados, versiones y builds limpios |
| Mutation testing | Lógica crítica cuando exista |
| Deuda técnica | Bloqueos que afecten al hito |
| Evidencia | Comando, SHA, resultados verificables |

Objetivos no medidos: arranque frío <2 s, 60 FPS, interacción local <100 ms, RAM en equipo de referencia y WCAG 2.2 AA aplicable. Definir protocolo y hardware antes de exigir cifras. No usar estas metas para retrasar indefinidamente el primer flujo comercial.
