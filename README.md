# API REST de Productos · Proyecto Final

API REST para administrar el catálogo de productos de una tienda online. Permite **leer, crear, actualizar y eliminar** productos almacenados en **Firebase Firestore**, con una capa de **autenticación JWT** que protege las operaciones de escritura.

Proyecto Final del curso de Back-End con Node.js de Talento Tech.

🔗 **Deploy:** https://back-end-node-entrega-final.vercel.app

---

## Tecnologías

- **Node.js** + **Express** (servidor y rutas)
- **Firebase Firestore** (base de datos en la nube)
- **JSON Web Token** (autenticación)
- **CORS**, **body-parser**, **dotenv**

---

## Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/ImDeathProof/back-end-node-entrega-final.git
cd back-end-node-entrega-final

# 2. Instalar dependencias
npm install

# 3. Crear el archivo .env a partir del ejemplo y completar los valores
cp .env.example .env

# 4. Iniciar el servidor
npm run start      # modo normal
npm run dev        # modo desarrollo (se reinicia al guardar cambios)
```

El servidor queda escuchando en `http://localhost:3000` (o el puerto definido en `PORT`).

---

## Variables de entorno

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto `3000`) |
| `FIREBASE_API_KEY` | Configuración de la app web de Firebase |
| `FIREBASE_AUTH_DOMAIN` | 〃 |
| `FIREBASE_PROJECT_ID` | 〃 |
| `FIREBASE_STORAGE_BUCKET` | 〃 |
| `FIREBASE_MESSAGING_SENDER_ID` | 〃 |
| `FIREBASE_APP_ID` | 〃 |
| `JWT_SECRET` | Clave secreta para firmar los tokens |
| `JWT_EXPIRES_IN` | Duración del token (ej: `1h`) |
| `AUTH_EMAIL` | Email del usuario administrador |
| `AUTH_PASSWORD` | Contraseña del usuario administrador |

> El usuario administrador se configura mediante variables de entorno.

---

## Estructura del proyecto

```
├── index.js                 # Punto de entrada: configuración del servidor Express
├── .env.example             # Variables de entorno requeridas
└── src/
    ├── config/              # Conexión a servicios externos (Firebase)
    ├── routes/              # Definición de endpoints
    ├── controllers/         # Manejo de request/response y validaciones
    ├── services/            # Lógica de negocio
    ├── models/              # Acceso a datos (Firestore)
    └── middlewares/         # Middleware de autenticación JWT
```

Flujo de una petición: **routes → middlewares → controllers → services → models → Firestore**

---

## Endpoints

### Autenticación

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/auth/login` | Recibe `email` y `password`, devuelve un Bearer token |

**Body:**
```json
{
  "email": "admin@ejemplo.com",
  "password": "tu_password"
}
```

**Respuesta (200):**
```json
{
  "token": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Productos

| Método | Ruta | Requiere token | Descripción |
|---|---|:---:|---|
| `GET` | `/api/products` | No | Devuelve todos los productos |
| `GET` | `/api/products/:id` | No | Devuelve el producto con el ID indicado |
| `POST` | `/api/products/create` | **Sí** | Crea un producto nuevo |
| `PUT` | `/api/products/:id` | **Sí** | Actualiza un producto existente |
| `DELETE` | `/api/products/:id` | **Sí** | Elimina el producto con el ID indicado |

**Body para crear un producto:**
```json
{
  "nombre": "Remera básica",
  "precio": 15000,
  "categoria": "ropa",
  "stock": 10
}
```

| Campo | Tipo | Requerido |
|---|---|:---:|
| `nombre` | string | ✔ |
| `precio` | number (≥ 0) | ✔ |
| `categoria` | string | ✔ |
| `stock` | integer (≥ 0) | ✔ |

---

## Autenticación

Las rutas protegidas requieren enviar el token obtenido en `/auth/login` en el header `Authorization`:

```
Authorization: Bearer <token>
```

En Postman: pestaña **Authorization** → tipo **Bearer Token** → pegar el token (sin la palabra `Bearer`).

---

## Códigos de respuesta

| Código | Significado |
|---|---|
| `200` | Operación exitosa |
| `201` | Producto creado |
| `400` | Datos inválidos, campos faltantes o JSON mal formado |
| `401` | No se envió token o credenciales de login incorrectas |
| `403` | Token inválido o expirado |
| `404` | Producto o ruta no encontrados |
| `500` | Error interno o el servicio de datos no responde |
