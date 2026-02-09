# 📝 Task Tracker API

API REST para gestión de tareas desarrollada con **TypeScript**, **Express** y almacenamiento en memoria.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecución](#ejecución)
- [Endpoints de la API](#endpoints-de-la-api)
- [Modelo de Datos](#modelo-de-datos)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Validaciones](#validaciones)
- [Manejo de Errores](#manejo-de-errores)
- [Decisiones de Diseño](#decisiones-de-diseño)

---

## ✨ Características

✅ **CRUD completo** de tareas  
✅ **TypeScript** para type safety  
✅ **Arquitectura MVC** clara y escalable  
✅ **Validaciones robustas** de entrada  
✅ **Manejo de errores** consistente  
✅ **Almacenamiento en memoria** (no requiere base de datos)  
✅ **Filtrado** de tareas por estado  
✅ **Código limpio**

---

## 📦 Requisitos Previos

- **Node.js** >= 16.x
- **npm** >= 8.x o **yarn**

---

## 🚀 Instalación

```bash
# Clonar el repositorio (o descomprimir)
cd task-tracker-api

# Instalar dependencias
npm install
```

---

## ⚙️ Configuración

### Variables de Entorno

Edita el archivo `.env`:

```env
PORT=3000
```

---

## ▶️ Ejecución

### Modo Desarrollo (con hot-reload)

```bash
npm run dev
```

### Compilar TypeScript

```bash
npm run build
```

### Modo Producción

```bash
npm run build
npm start
```

El servidor estará disponible en: **http://localhost:3000**

---

## 🔌 Endpoints de la API

### Base URL
```
http://localhost:3000
```

### 1️⃣ Crear una Tarea

**`POST /tasks`**

Crea una nueva tarea.

**Request Body:**
```json
{
  "title": "Título de la tarea",
  "description": "Descripción opcional"
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "title": "Título de la tarea",
  "description": "Descripción opcional",
  "completed": false,
  "createdAt": "2024-02-09T10:30:00.000Z"
}
```

---

### 2️⃣ Listar Todas las Tareas

**`GET /tasks`**

Obtiene todas las tareas. Opcionalmente filtra por estado.

**Query Parameters:**
- `completed` (opcional): `true` | `false`

**Response:** `200 OK`
```json
{
  "count": 2,
  "tasks": [
    {
      "id": 1,
      "title": "Tarea 1",
      "description": "Descripción",
      "completed": false,
      "createdAt": "2024-02-09T10:30:00.000Z"
    },
    {
      "id": 2,
      "title": "Tarea 2",
      "description": "",
      "completed": true,
      "createdAt": "2024-02-09T10:31:00.000Z",
      "completedAt": "2024-02-09T10:35:00.000Z"
    }
  ]
}
```

**Ejemplos:**
```bash
# Todas las tareas
GET /tasks

# Solo tareas completadas
GET /tasks?completed=true

# Solo tareas pendientes
GET /tasks?completed=false
```

---

### 3️⃣ Obtener una Tarea

**`GET /tasks/:id`**

Obtiene una tarea específica por ID.

**Response:** `200 OK`
```json
{
  "id": 1,
  "title": "Tarea 1",
  "description": "Descripción",
  "completed": false,
  "createdAt": "2024-02-09T10:30:00.000Z"
}
```

**Errores:**
- `400` - ID inválido
- `404` - Tarea no encontrada

---

### 4️⃣ Marcar como Completada

**`PATCH /tasks/:id/complete`**

Marca una tarea como completada.

**Response:** `200 OK`
```json
{
  "id": 1,
  "title": "Tarea 1",
  "description": "Descripción",
  "completed": true,
  "createdAt": "2024-02-09T10:30:00.000Z",
  "completedAt": "2024-02-09T10:35:00.000Z"
}
```

**Errores:**
- `400` - Tarea ya completada o ID inválido
- `404` - Tarea no encontrada

---

### 5️⃣ Actualizar una Tarea

**`PUT /tasks/:id`**

Actualiza el título y descripción de una tarea.

**Request Body:**
```json
{
  "title": "Título actualizado",
  "description": "Nueva descripción"
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "title": "Título actualizado",
  "description": "Nueva descripción",
  "completed": false,
  "createdAt": "2024-02-09T10:30:00.000Z",
  "updatedAt": "2024-02-09T10:40:00.000Z"
}
```

---

### 6️⃣ Eliminar una Tarea

**`DELETE /tasks/:id`**

Elimina una tarea permanentemente.

**Response:** `204 No Content`

**Errores:**
- `400` - ID inválido
- `404` - Tarea no encontrada

---

## 📊 Modelo de Datos

### Interface `Task`

```typescript
interface Task {
  id: number;              // ID único autogenerado
  title: string;           // Título (requerido, max 200 chars)
  description: string;     // Descripción
  completed: boolean;      // Estado de completado
  createdAt: Date;         // Fecha de creación
  completedAt?: Date;      // Fecha de completado (opcional)
  updatedAt?: Date;        // Fecha de última actualización (opcional)
}
```

---

## 💡 Ejemplos de Uso

### Con cURL

```bash
# Crear tarea
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Aprender TypeScript","description":"Estudiar tipos e interfaces"}'

# Listar todas las tareas
curl http://localhost:3000/tasks

# Obtener tarea con ID 1
curl http://localhost:3000/tasks/1

# Completar tarea
curl -X PATCH http://localhost:3000/tasks/1/complete

# Actualizar tarea
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Dominar TypeScript","description":"Practicar todos los días"}'

# Eliminar tarea
curl -X DELETE http://localhost:3000/tasks/1

# Filtrar tareas completadas
curl http://localhost:3000/tasks?completed=true
```

### Con JavaScript (fetch)

```javascript
// Crear tarea
const response = await fetch('http://localhost:3000/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Mi tarea',
    description: 'Descripción de prueba'
  })
});

const task = await response.json();
console.log(task);
```

---

## ✅ Validaciones

### Validación de Entrada

| Campo | Regla |
|-------|-------|
| `title` | Requerido, string, no vacío, máx 200 caracteres |
| `description` | Opcional, string |
| `id` | Debe ser un número válido |

### Validación de Estado

- No se puede completar una tarea ya completada
- No se puede actualizar/eliminar una tarea inexistente

---

## ⚠️ Manejo de Errores

### Códigos de Estado HTTP

| Código | Descripción |
|--------|-------------|
| `200` | Operación exitosa |
| `201` | Recurso creado exitosamente |
| `204` | Recurso eliminado (sin contenido) |
| `400` | Solicitud inválida (validación fallida) |
| `404` | Recurso no encontrado |
| `500` | Error interno del servidor |

### Formato de Error

```json
{
  "error": "Mensaje de error",
  "details": ["Detalle 1", "Detalle 2"]
}
```



## 👨‍💻 Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **TypeScript** - Superset tipado de JavaScript
- **Express** - Framework web minimalista
- **dotenv** - Gestión de variables de entorno

---

## 📝 Licencia

MIT

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork del proyecto
2. Crea una rama (`git checkout -b feature/mejora`)
3. Commit de cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

---

## 📧 Contacto

Para preguntas o sugerencias, abre un issue en el repositorio.

---# salud360CRUD
