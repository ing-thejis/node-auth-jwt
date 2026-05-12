# FEATURE SPECIFICATION

## Feature Name

JWT Authentication System

---

# 1. Objetivo

Construir un sistema de autenticación JWT usando Node.js y Express.

El sistema debe permitir:

- Registro
- Login
- Protección de rutas
- Validación de datos
- Manejo de errores

---

# 2. Stack Técnico

## Package manager

- pnpm

## Backend

- Node.js
- Express

## Seguridad

- JWT
- bcrypt

## Validaciones

- Zod

## Database

- MongoDB
- mongoose

---

# 3. Requisitos Funcionales

## Registro de Usuario

Endpoint:
POST /api/auth/register

Input:

```json
{
  "email": "test@mail.com",
  "password": "12345678"
}
```

Validaciones:

- email válido
- password mínimo 8 caracteres

Proceso:

1. Validar body
2. Verificar usuario existente
3. Hash password
4. Guardar usuario

Output:

```json
{
  "success": true,
  "message": "User created"
}
```

---

## Login

Endpoint:
POST /api/auth/login

Input:

```json
{
  "email": "test@mail.com",
  "password": "12345678"
}
```

Proceso:

1. Buscar usuario
2. Comparar password
3. Generar JWT

Output:

```json id="g4f0j5"
{
  "token": "jwt_token"
}
```

---

## Ruta Protegida

Endpoint:
GET /api/users/profile

Headers:
Authorization: Bearer token

Output:

```json id="0g6ykq"
{
  "id": "user_id",
  "email": "test@mail.com"
}
```

---

# 4. Requisitos Técnicos

## Arquitectura

```txt id="jlwmr0"
src/
 ├── modules/
 │    └── auth/
 │         ├── auth.controller.js
 │         ├── auth.service.js
 │         ├── auth.routes.js
 │         ├── auth.schema.js
 │         └── auth.repository.js
 │
 ├── middlewares/
 ├── utils/
 ├── config/
 └── app.js
```

---

# 5. Seguridad

Implementar:

- bcrypt hashing
- JWT expiration
- helmet
- rate limiting
- cors

JWT:

- duración: 1h

---

# 6. Middleware Auth

Responsabilidades:

- validar bearer token
- verificar jwt
- manejar errores
- agregar req.user

Errores:

- token inválido
- token expirado
- unauthorized

---

# 7. Validaciones

Usar Zod.

Schema de registro:

- email requerido
- password mínimo 8 caracteres

---

# 8. Manejo de errores

Formato estándar:

```json id="qf7lf2"
{
  "success": false,
  "message": "Error message"
}
```

Centralizar con middleware global.

---

# 9. Testing

Casos mínimos:

- register success
- register duplicate
- login success
- login invalid credentials
- protected route success
- protected route unauthorized

---

# 10. Definition of Done

La feature se considera terminada cuando:

- Todos los endpoints funcionan
- Validaciones implementadas
- JWT funcional
- Testing passing
- Código modular
- No hardcoded secrets
- ESLint clean
