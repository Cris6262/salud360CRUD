# 🚀 Guía Rápida de Inicio

## Instalación y Ejecución en 3 Pasos

### 1️⃣ Instalar Dependencias
```bash
npm install
```

### 2️⃣ Configurar Variables de Entorno (Opcional)
```bash
# El proyecto funciona con valores por defecto
# Si quieres personalizar, edita .env
PORT=3000
```

### 3️⃣ Ejecutar el Servidor
```bash
# Modo desarrollo (con hot-reload)
npm run dev

# O compilar y ejecutar
npm run build
npm start
```

## ✅ Verificar que Funciona

Abre tu navegador en: **http://localhost:3000**

Deberías ver:
```json
{
  "message": "Task Tracker API",
  "version": "1.0.0",
  "status": "active"
}
```

## 📝 Primer Request - Crear una Tarea

### Opción 1: Con cURL
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi primera tarea","description":"Probar la API"}'
```

### Opción 2: Con Navegador + Console
```javascript
fetch('http://localhost:3000/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Mi primera tarea',
    description: 'Probar la API'
  })
})
.then(r => r.json())
.then(console.log);
```

### Opción 3: Con el archivo requests.http
Si usas VS Code con la extensión **REST Client**:
1. Abre `requests.http`
2. Haz click en "Send Request" sobre cualquier ejemplo

## 📋 Ver Todas las Tareas

```bash
curl http://localhost:3000/tasks
```

## ✔️ Completar una Tarea

```bash
curl -X PATCH http://localhost:3000/tasks/1/complete
```

## 🎯 Endpoints Principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/tasks` | Listar todas las tareas |
| `POST` | `/tasks` | Crear una nueva tarea |
| `PATCH` | `/tasks/:id/complete` | Marcar como completada |

## 📖 Documentación Completa

Para más detalles, consulta el [README.md](./README.md) completo.

## ❓ Problemas Comunes

### Error: Puerto en uso
```bash
# Cambiar el puerto en .env
PORT=3001
```

### Error: Módulos no encontrados
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error al compilar TypeScript
```bash
# Limpiar y recompilar
rm -rf dist
npm run build
```

---

**¡Listo! Ya tienes tu API funcionando 🎉**
