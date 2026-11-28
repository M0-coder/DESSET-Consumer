# Calidad y evidencia

La CI inicial comprueba estructura, sintaxis JS y pruebas unitarias de navegación. No representa compilación ni validación de Windows, Android o iOS.

| Dimensión | Criterio para avanzar |
|---|---|
| Arquitectura | Límites por plataforma; contratos revisados |
| Compilación | Windows: Cargo.lock, toolchain fijada (pendiente validar), build limpio; Android/iOS: sus proyectos y builds cuando se activen |
| Pruebas unitarias | Lógica implementada, casos negativos |
| Instrumentadas/UI | Windows en host real; Android emulador/dispositivo; iOS simulador/dispositivo |
| Cobertura | Medir por módulo real; sin porcentajes inventados |
| Análisis estático | Sintaxis JS inicial; lint y Clippy al activar toolchains |
| CI | Jobs separados, permisos mínimos, SHA y logs |
| Seguridad | CSP, revisión de permisos, dependencias, SBOM y firma antes de release |
| Reproducibilidad | Lockfiles y toolchains fijados; build desde clon limpio |
| Mutation testing | Para lógica crítica cuando exista; no simular resultados |
| Deuda técnica | Registrar bloqueos y resolver los que afectan al hito |
| Evidencia | SHA, comando, resultado, artefacto/log; nunca declarar PASS sin ejecución |

Criterio de cierre de esta fundación: estructura revisada y CI inicial satisfactoria. Siguiente hito: ejecutar el shell de Windows y comprobar navegación. No publicar.
