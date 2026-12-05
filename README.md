# Proyecto final

API REST hecha con Node.js, Express y Firebase para administrar productos.

Instalar y ejecutar:

```bash
npm install
npm start
```

Hay que completar los datos de Firebase en el archivo `.env`.

Login:

```http
POST /auth/login

{
  "username": "admin",
  "password": "admin123"
}
```

El token devuelto se envía en las rutas protegidas:

```text
Authorization: Bearer <token>
```

Rutas:

- GET `/api/products`
- GET `/api/products/:id`
- POST `/api/products/create`
- PUT `/api/products/:id`
- DELETE `/api/products/:id`

Ejemplo:

```json
{
  "name": "Notebook Lenovo",
  "price": 850000,
  "category": "Tecnología",
  "description": "Notebook para estudio y trabajo"
}
```
