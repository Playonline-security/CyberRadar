# Registro de riesgos – CyberRadar

Este documento reúne la identificación, evaluación y estrategias de respuesta de los 26 riesgos del proyecto, organizados en diez categorías. La puntuación es el producto de la probabilidad y el impacto, ambos valorados de 1 a 5.

## Riesgos técnicos

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-001 | Imposibilidad de integrar al menos tres fuentes especializadas debido a limitaciones técnicas o mecanismos de acceso incompatibles. | 3 | 5 | Alto (15) | Jonathan Uzcátegui | Evaluar anticipadamente la viabilidad técnica de las fuentes mediante pruebas de concepto e identificar fuentes alternativas compatibles. |
| R-002 | Cambios en las API, formatos o estructuras de las fuentes externas que afecten los mecanismos de integración implementados. | 3 | 4 | Alto (12) | Euclides Pérez | Implementar mecanismos de integración independientes para cada fuente, documentar sus especificaciones y realizar pruebas periódicas de compatibilidad. |
| R-003 | Fallos de integración entre el frontend, backend y base de datos que comprometan el funcionamiento conjunto de la plataforma. | 3 | 4 | Alto (12) | Euclides Pérez | Establecer contratos de comunicación mediante la API REST, mantener configuraciones compatibles y realizar pruebas de integración incrementales. |
| R-004 | Deficiencias en los mecanismos de normalización y desduplicación que generen publicaciones inconsistentes o repetidas. | 4 | 3 | Alto (12) | Euclides Pérez | Definir un modelo común de información, establecer reglas de validación y desduplicación y comprobar su funcionamiento con publicaciones de diferentes fuentes. |
| R-005 | Deficiencias en los mecanismos de consulta, búsqueda y filtrado que dificulten la recuperación de información relevante. | 3 | 4 | Alto (12) | Euclides Pérez | Definir criterios verificables de búsqueda y filtrado, utilizar conjuntos representativos de publicaciones y realizar pruebas funcionales sobre los resultados obtenidos. |

## Riesgos económicos

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-006 | Aparición de costos no previstos asociados a servicios de alojamiento, acceso a fuentes externas o herramientas necesarias para el proyecto. | 3 | 3 | Medio (9) | Jonathan Uzcátegui | Evaluar anticipadamente los costos y límites de los servicios, priorizar alternativas económicamente viables y controlar periódicamente las desviaciones del presupuesto. |

## Riesgos humanos

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-007 | Reducción de la disponibilidad de integrantes del equipo que comprometa la ejecución de actividades bajo su responsabilidad, especialmente aquellas que requieren conocimientos especializados. | 4 | 4 | Alto (16) | Jonathan Uzcátegui | Revisar periódicamente la disponibilidad del equipo, compartir conocimientos sobre los componentes críticos y prever la redistribución de actividades según las competencias y capacidad disponible. |
| R-008 | Insuficiencia de competencias técnicas para implementar determinados componentes de la plataforma, generando dificultades de desarrollo y retrabajo. | 3 | 4 | Alto (12) | Jonathan Uzcátegui | Identificar anticipadamente las necesidades de aprendizaje, realizar ejercicios técnicos y pruebas de concepto, y promover el acompañamiento entre los integrantes. |

## Riesgos operacionales

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-009 | Interrupción de la actualización periódica de publicaciones debido a la indisponibilidad de fuentes externas o restricciones en la frecuencia de consulta. | 4 | 4 | Alto (16) | Euclides Pérez | Ajustar la frecuencia de actualización a las restricciones de cada fuente, implementar mecanismos de reintento controlado y registrar los resultados de las actualizaciones. |
| R-010 | Recopilación de publicaciones desactualizadas, poco relevantes o insuficientes para las necesidades de información de las pymes. | 3 | 4 | Alto (12) | Jonathan Uzcátegui | Establecer criterios de selección y revisión de fuentes considerando su confiabilidad, actualidad, cobertura temática y pertinencia para las pymes. |
| R-011 | Cobertura insuficiente de las pruebas debido a casos o datos de prueba poco representativos, dejando defectos sin identificar. | 3 | 4 | Alto (12) | Yeimy Lozano | Elaborar casos de prueba vinculados con los requisitos y criterios de aceptación, utilizar datos representativos e incluir escenarios normales, excepcionales y de error. |
| R-012 | Dificultades de navegación y comprensión de los contenidos por parte de usuarios con conocimientos limitados en ciberseguridad. | 3 | 3 | Medio (9) | Yeimy Lozano | Validar los prototipos y flujos de navegación con usuarios representativos, emplear un lenguaje comprensible y ajustar las interfaces según los resultados de las pruebas de usabilidad. |
| R-013 | Documentación técnica o de usuario insuficiente o desactualizada que dificulte la utilización, mantenimiento o posterior despliegue de la plataforma. | 2 | 3 | Medio (6) | Euclides Pérez | Elaborar y actualizar la documentación durante el desarrollo, mantener su correspondencia con la versión entregada y verificar la reproducibilidad de los procedimientos documentados. |

## Riesgos de seguridad

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-014 | Acceso no autorizado a cuentas, datos personales u operaciones restringidas debido a vulnerabilidades en los mecanismos de autenticación y autorización. | 3 | 5 | Alto (15) | Jonathan Uzcátegui | Implementar controles de autenticación y autorización, almacenamiento seguro de contraseñas, comunicación cifrada y pruebas de acceso a operaciones restringidas. |
| R-015 | Incorporación de contenido malicioso procedente de fuentes externas debido a deficiencias en los mecanismos de validación y procesamiento de información. | 3 | 4 | Alto (12) | Jonathan Uzcátegui | Tratar la información externa como contenido no confiable, validar y sanear los datos recibidos y evitar la ejecución de contenido activo procedente de las publicaciones. |
| R-016 | Pérdida o corrupción de información almacenada debido a fallos del sistema, errores de operación o deficiencias en los mecanismos de respaldo. | 2 | 4 | Medio (8) | Euclides Pérez | Establecer mecanismos de respaldo periódico de la base de datos, aplicar restricciones de integridad y verificar los procedimientos de restauración. |

## Riesgos de infraestructura

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-017 | Indisponibilidad de equipos de cómputo o servicios de conectividad necesarios para ejecutar las actividades del proyecto. | 3 | 3 | Medio (9) | Jonathan Uzcátegui | Mantener copias actualizadas del trabajo en el repositorio y prever alternativas de conectividad, acceso a equipos y reorganización temporal de actividades. |
| R-018 | Limitaciones de compatibilidad, capacidad o disponibilidad del servicio de alojamiento que dificulten el despliegue y funcionamiento de CyberRadar. | 3 | 4 | Alto (12) | Euclides Pérez | Evaluar anticipadamente los requisitos técnicos, costos y restricciones de los proveedores de alojamiento, realizar pruebas preliminares de despliegue e identificar alternativas compatibles. |
| R-019 | Fallos de configuración del entorno de producción que impidan el funcionamiento de componentes previamente validados en el entorno de pruebas. | 3 | 4 | Alto (12) | Euclides Pérez | Documentar las configuraciones necesarias, mantener la compatibilidad entre entornos, utilizar listas de verificación y ejecutar pruebas posteriores al despliegue. |

## Riesgos de cronograma

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-020 | Subestimación de la complejidad y duración de las actividades que genere retrasos en la ruta crítica y comprometa el cumplimiento del plazo establecido. | 4 | 5 | Crítico (20) | Jonathan Uzcátegui | Revisar periódicamente el avance real frente al cronograma, actualizar las estimaciones de trabajo pendiente, priorizar las actividades críticas y redistribuir recursos cuando resulte viable. |
| R-021 | Identificación de defectos críticos o altos cuya cantidad o complejidad supere el tiempo previsto para las correcciones y retrase la aprobación de la primera versión. | 3 | 5 | Alto (15) | Jonathan Uzcátegui | Ejecutar pruebas durante el desarrollo, registrar y priorizar los defectos según su gravedad y realizar correcciones tempranas para reducir su acumulación durante la validación final. |

## Riesgos de comunicación

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-022 | Deficiencias en la comunicación y coordinación del equipo que generen interpretaciones diferentes de los requisitos, inconsistencias entre componentes o retrabajo. | 3 | 4 | Alto (12) | Jonathan Uzcátegui | Establecer reuniones periódicas de seguimiento, documentar las decisiones y acuerdos técnicos y mantener actualizada la información sobre actividades, dependencias y responsabilidades. |

## Riesgos de alcance

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-023 | Incorporación de funcionalidades no contempladas en el alcance aprobado debido a solicitudes o cambios gestionados inadecuadamente. | 3 | 4 | Alto (12) | Jonathan Uzcátegui | Establecer un procedimiento de control de cambios, evaluar sus efectos sobre el alcance, tiempo y recursos, y aplazar las funcionalidades adicionales que no sean aprobadas para la primera versión. |

## Riesgos legales y regulatorios

| ID | Riesgo | Probabilidad | Impacto | Nivel | Responsable | Estrategia de respuesta |
|---|---|---:|---:|---|---|---|
| R-024 | Incumplimiento de las condiciones de acceso, almacenamiento, reproducción o redistribución de publicaciones establecidas por las fuentes externas. | 3 | 5 | Alto (15) | Jonathan Uzcátegui | Excluir las fuentes cuyas condiciones de uso no permitan el tratamiento previsto de sus publicaciones y utilizar únicamente mecanismos de acceso y modalidades de reproducción autorizados. |
| R-025 | Incumplimiento de las obligaciones relacionadas con el tratamiento y la protección de datos personales de los usuarios. | 2 | 5 | Alto (10) | Jonathan Uzcátegui | Identificar las obligaciones legales aplicables, limitar la recopilación de datos personales a los estrictamente necesarios, establecer políticas de tratamiento e implementar los controles correspondientes. |
| R-026 | Utilización de bibliotecas, dependencias o componentes de software cuyas licencias sean incompatibles con las condiciones de desarrollo y distribución de CyberRadar. | 2 | 3 | Medio (6) | Euclides Pérez | Verificar las licencias de los componentes antes de incorporarlos y excluir o sustituir aquellos cuyas condiciones sean incompatibles con el proyecto. |

