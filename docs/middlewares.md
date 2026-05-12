# Middlewares

Los middlewares en Express.js son funciones que tienen acceso al objeto de solicitud (`req`), al objeto de respuesta (`res`) y a la siguiente función de middleware en el ciclo de solicitud/respuesta (`next`). 

En este proyecto, se han implementado los siguientes middlewares personalizados:

## 1. `auth.middleware.js`

Este middleware se encarga de proteger las rutas privadas asegurando que el cliente envía un token válido.

- **Función**: Verifica la existencia de un token en el header `Authorization` (formato `Bearer <token>`).
- **Proceso**: Extrae el token, verifica su validez y decodifica la carga útil (payload) utilizando `jsonwebtoken`.
- **Efecto**: Si es válido, inyecta los datos decodificados en `req.user` para que los controladores posteriores puedan acceder a la identidad del usuario que hace la petición. Si es inválido o ha expirado, responde con un código de estado `401 Unauthorized`.

## 2. `error.middleware.js`

Este es el manejador de errores global de la aplicación. Se registra al final de toda la cadena de rutas en `app.js`.

- **Función**: Capturar errores lanzados o pasados mediante `next(error)` desde los controladores o servicios.
- **Manejo de Errores Zod**: Detecta si el error es una instancia de `ZodError` (fallo de validación de esquemas) y responde automáticamente con un código `400 Bad Request` listando los problemas encontrados.
- **Errores Genéricos**: Para otros tipos de errores, verifica si tienen un `statusCode` definido. Si es un error del servidor (500 o superior), lo registra usando el sistema de logs.
- **Efecto**: Garantiza que los errores se devuelvan al cliente en un formato JSON estándar (`{ success: false, message: ... }`), evitando que la aplicación colapse.

## 3. `httpLogger.middleware.js`

Este middleware registra información detallada sobre cada solicitud HTTP entrante.

- **Función**: Interceptar las peticiones y calcular cuánto tiempo tardan en ser respondidas.
- **Proceso**: Guarda el tiempo de inicio al entrar la petición. Luego, escucha el evento `finish` de la respuesta (`res`) para calcular la duración total (`ms`).
- **Integración con Winston**: Utiliza el logger configurado (`winston`) para registrar la información. Dependiendo del código de estado HTTP (`res.statusCode`), asigna un nivel de log dinámico:
  - `error`: Para códigos 500 y superiores.
  - `warn`: Para códigos en el rango de los 400.
  - `http`: Para cualquier otra petición (generalmente respuestas exitosas).
