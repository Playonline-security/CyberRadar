
# 4.0 Desarrollo de la plataforma

| **ID** | 4.0 |
|---|---|
| **Nombre del trabajo** | Desarrollo de la plataforma |
| **Descripción** | Implementar los componentes funcionales de CyberRadar a partir de los diseños aprobados, incluyendo la interfaz web, los servicios del backend, la gestión de usuarios, la integración de fuentes especializadas de ciberseguridad, el procesamiento y almacenamiento de publicaciones, las herramientas de consulta y los controles de seguridad. |
| **Responsable** | Jonathan Uzcátegui González, líder del proyecto. |
| **Dependencias** | Requiere la finalización de la cuenta de control 3.0 Diseño de la solución, especialmente la aprobación de la arquitectura, el modelo de base de datos, los prototipos de interfaz y los diseños de integración y seguridad. |

## Tareas

| Tarea | Responsable | Duración |
|---|---|---|
| 4.1 Interfaz web | Yeimy Nohemí Lozano Amaya | 12 días hábiles |
| 4.2 Backend y API REST | Jonathan Uzcátegui González y Euclides Segundo Pérez Fernández | 12 días hábiles |
| 4.3 Gestión de usuarios y autenticación | Jonathan Uzcátegui González | 5 días hábiles |
| 4.4 Integración y actualización de fuentes | Euclides Segundo Pérez Fernández y Jonathan Uzcátegui González | 10 días hábiles |
| 4.5 Almacenamiento, normalización y desduplicación | Euclides Segundo Pérez Fernández | 7 días hábiles |
| 4.6 Módulo de consulta, búsqueda y filtrado | Yeimy Nohemí Lozano Amaya y Euclides Segundo Pérez Fernández | 6 días hábiles |
| 4.7 Controles de seguridad implementados | Jonathan Uzcátegui González | 5 días hábiles |

## Entregables

| **Entregable** | **Descripción** |
|---|---|
| Interfaz web funcional | Aplicación desarrollada con React, TypeScript y Vite, que permite navegar por las principales secciones de CyberRadar y utilizar las funcionalidades disponibles para los usuarios. |
| Backend y API REST | Servicios desarrollados con Java y Spring Boot para gestionar las operaciones de la plataforma, procesar solicitudes y establecer la comunicación con la base de datos y el frontend. |
| Módulo de gestión de usuarios | Funcionalidades de registro, inicio y cierre de sesión, autenticación y control de acceso a las operaciones que requieren identificación del usuario. |
| Módulo de integración de fuentes | Componente que obtiene información de al menos tres fuentes especializadas de ciberseguridad y ejecuta procesos de actualización periódica de las publicaciones. |
| Sistema de almacenamiento y procesamiento | Base de datos PostgreSQL y procesos para almacenar, normalizar y desduplicar publicaciones, conservando información relevante sobre su origen y actualización. |
| Módulo de consulta y búsqueda | Funcionalidades que permiten consultar publicaciones de ciberseguridad, realizar búsquedas y aplicar filtros para localizar información de interés. |
| Controles de seguridad implementados | Mecanismos de protección aplicados a la autenticación, autorización, validación de datos, manejo de información sensible y comunicación entre componentes. |

## Información adicional

| **Aspecto** | **Descripción** |
|---|---|
| Requisitos de calidad | Los componentes deben cumplir los requisitos funcionales y no funcionales definidos durante la planificación, respetar la arquitectura aprobada y mantener una integración coherente. El código debe organizarse de manera que facilite su mantenimiento, mientras que los procesos de actualización, almacenamiento y consulta deben manejar adecuadamente los errores y evitar la duplicación innecesaria de información. |
| Estimación de costos | Se consideran los costos asociados al tiempo de desarrollo del equipo, los recursos de cómputo, las herramientas de programación y los servicios necesarios para integrar y almacenar información. Estos valores se consolidarán en el presupuesto general del proyecto. |
| Recursos necesarios | Participación de los tres integrantes, equipos de cómputo, IntelliJ IDEA u otros entornos de desarrollo, React, TypeScript, Vite, Java, Spring Boot, PostgreSQL, Git, GitHub y acceso a los servicios de las fuentes especializadas seleccionadas. |
| Hito | Primera versión funcional de CyberRadar desarrollada e integrada, con los módulos principales disponibles para iniciar las pruebas y la validación. |
| Duración aproximada | 25 días hábiles, considerando el desarrollo paralelo de componentes y las dependencias técnicas necesarias para su integración. |

## Criterios de aceptación

| **Criterio** | **Condición de cumplimiento** |
|---|---|
| Interfaz web | La aplicación permite navegar por las secciones principales y utilizar las funcionalidades previstas, con una presentación coherente con los prototipos aprobados. |
| Backend y API REST | Los servicios implementados permiten ejecutar las operaciones requeridas por la plataforma y establecer comunicación con el frontend y la base de datos. |
| Gestión de usuarios | Los usuarios pueden registrarse, iniciar y cerrar sesión, y acceder únicamente a las operaciones autorizadas según los controles definidos. |
| Integración de fuentes | La plataforma obtiene información de al menos tres fuentes especializadas de ciberseguridad y dispone de un mecanismo para actualizar periódicamente las publicaciones. |
| Almacenamiento y procesamiento | Las publicaciones se almacenan en PostgreSQL con sus datos relevantes normalizados y se aplican mecanismos para identificar y evitar registros duplicados. |
| Consulta, búsqueda y filtrado | Los usuarios pueden consultar las publicaciones almacenadas, realizar búsquedas y aplicar filtros que permitan localizar información según los criterios definidos. |
| Implementación de seguridad | Se encuentran implementados los controles de autenticación, autorización, validación de entradas y protección de información sensible contemplados en el diseño. |
| Validación de la cuenta de control | Los siete componentes se encuentran desarrollados e integrados, con las funcionalidades principales disponibles para comenzar las pruebas de la plataforma. |
