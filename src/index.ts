import dotenv from 'dotenv';
import app from './app';

dotenv.config();

const PORT = process.env.PORT;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en: http://localhost:${PORT}`);
  console.log(`Fecha de inicio: ${new Date().toLocaleString()}`);
  console.log('');
  console.log('Endpoints disponibles:');
  console.log('   GET    /tasks              - Listar todas las tareas');
  console.log('   GET    /tasks/:id          - Obtener tarea por ID');
  console.log('   POST   /tasks              - Crear nueva tarea');
  console.log('   PUT    /tasks/:id          - Actualizar tarea');
  console.log('   PATCH  /tasks/:id/complete - Completar tarea');
  console.log('   DELETE /tasks/:id          - Eliminar tarea');
});

// Manejo de cierre gracioso
process.on('SIGTERM', () => {
  console.log('\n⚠️  SIGTERM recibido. Cerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n⚠️  SIGINT recibido. Cerrando servidor...');
  process.exit(0);
});
