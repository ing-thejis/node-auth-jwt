# Configuración (Carpeta `config`)

La carpeta `config` está destinada a almacenar los archivos responsables de la inicialización de conexiones externas, variables de entorno y configuraciones generales del proyecto que se ejecutan al iniciar el servidor.

## `db.js`

Este archivo contiene la lógica para establecer la conexión con la base de datos principal de la aplicación.

- **Tecnología**: Utiliza `mongoose`, un ODM (Object Data Modeling) para MongoDB.
- **Función Principal**: Exporta la función asíncrona `connectDB()`.
- **Proceso**:
  - Intenta conectar a MongoDB usando la cadena de conexión proveída por la variable de entorno `MONGO_URI` (`process.env.MONGO_URI`).
  - Si la conexión es exitosa, imprime un mensaje de éxito en la consola.
  - Si la conexión falla, captura el error, imprime un mensaje describiendo la causa del fallo y termina el proceso de Node.js invocando `process.exit(1)`. Esto es crucial para asegurar que la aplicación no se quede ejecutándose si no cuenta con su base de datos principal, siguiendo las mejores prácticas de fail-fast.

Este archivo es invocado en `index.js` (el punto de entrada de la aplicación) antes de levantar el servidor HTTP, asegurando que la API no reciba peticiones antes de que la conexión a la base de datos esté lista.
