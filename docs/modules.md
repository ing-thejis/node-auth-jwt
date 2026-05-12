# Módulos del Sistema

La aplicación está dividida en módulos funcionales, cada uno responsable de un dominio de negocio específico. Actualmente, el sistema cuenta con los siguientes módulos:

## 1. Módulo `auth` (Autenticación)

Este módulo es el encargado de gestionar el registro, inicio de sesión y emisión de tokens de acceso para los usuarios.

- **`auth.routes.js`**: Define las rutas HTTP expuestas (`/api/auth/register` y `/api/auth/login`).
- **`auth.controller.js`**: Actúa como puente entre las rutas y la lógica de negocio. Valida los datos de entrada utilizando esquemas de Zod antes de pasarlos al servicio.
- **`auth.service.js`**: Contiene la lógica principal de negocio. Maneja el hashing de contraseñas (usando `bcryptjs`), verifica credenciales, genera los JWT (JSON Web Tokens) y coordina con el repositorio.
- **`auth.repository.js`**: Abstrae la interacción con la base de datos (MongoDB a través de Mongoose). Proporciona métodos específicos como `findByEmail`, `findById` y `create` sobre el modelo de Usuario.
- **`auth.schema.js`**: Define los esquemas de validación de Zod (`registerSchema` y `loginSchema`) para asegurar que los datos del cuerpo de la petición son correctos antes de ser procesados.

## 2. Módulo `users` (Usuarios)

Este módulo gestiona la información y operaciones relacionadas con los usuarios una vez que están autenticados.

- **`user.routes.js`**: Define las rutas relacionadas con los usuarios, como `/api/users/profile`. Protege estos endpoints inyectando el middleware de autenticación (`authMiddleware`).
- **`user.controller.js`**: Maneja las solicitudes entrantes. En el caso del perfil, simplemente extrae la información del usuario desde `req.user` (previamente inyectada por el middleware de autenticación) y la devuelve al cliente.
