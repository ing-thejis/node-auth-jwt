# Arquitectura Implementada

El proyecto utiliza una **Arquitectura en Capas (Layered Architecture)** con un enfoque fuertemente **Modular por Dominios (Feature-based/Module-based structure)**.

## Estructura de Capas

Dentro de cada módulo (como `auth` o `users`), el código se divide en capas lógicas de responsabilidad estricta:

1. **Rutas (`*.routes.js`)**: Encargadas únicamente de definir los endpoints HTTP y enlazar con el controlador adecuado. Aplican middlewares de protección si es necesario.
2. **Controladores (`*.controller.js`)**: Actúan como el punto de entrada de las solicitudes. Validan los inputs (usando Zod), llaman a la capa de servicios para procesar la petición y envían la respuesta HTTP estructurada. Atrapan errores y los pasan al manejador global.
3. **Servicios (`*.service.js`)**: Contienen toda la **lógica de negocio**. Realizan cálculos, encriptación, validación de reglas de negocio cruzadas e invocan a los repositorios. Son agnósticos de Express (no reciben `req` ni `res`).
4. **Repositorios (`*.repository.js`)**: Encapsulan y centralizan la interacción con la base de datos (MongoDB/Mongoose). Cualquier acceso a datos pasa por aquí.
5. **Esquemas (`*.schema.js`)**: Centralizan las reglas de validación de entrada (DTOS) asegurando que los datos siempre lleguen sanitizados al controlador.

## ¿Por qué se utiliza esta arquitectura?

1. **Separación de Responsabilidades (SoC - Separation of Concerns)**: Cada capa tiene un único motivo para cambiar. Si cambiamos la base de datos (de MongoDB a PostgreSQL), solo tocamos el Repositorio. Si cambiamos a un framework distinto a Express, solo cambiarían Rutas y Controladores, manteniendo intacto el Servicio.
2. **Escalabilidad y Mantenibilidad**: Organizar el código por módulos (ej. `auth/`, `users/`) en lugar de agrupar todo por tipo (todos los controladores juntos, todos los modelos juntos) hace que el proyecto escale mejor. Todo el contexto de "Autenticación" vive en un mismo lugar, lo que reduce la carga cognitiva para el desarrollador.
3. **Testabilidad**: 
   - Los **Servicios** son fácilmente testeables porque no dependen del framework web (`req`/`res`).
   - Los **Controladores** pueden testearse simulando (mocking) el servicio y verificando si devuelven los estados HTTP correctos.
   - Los **Repositorios** pueden mockearse para no golpear la base de datos en las pruebas unitarias.
4. **Reusabilidad**: Si otro módulo necesita buscar un usuario, puede llamar a `findByEmail` del `auth.repository.js` o a un método de servicio sin duplicar la consulta de base de datos.
5. **Resiliencia ante errores**: Al delegar la validación a la capa superior (Controlador + Esquemas) y centralizar los errores en el Middleware global, el flujo principal de código se mantiene limpio y libre de múltiples `try-catch` repetitivos.
