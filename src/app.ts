import express, { Application, Request, Response, NextFunction } from 'express';
import taskRoutes from './routes/taskRoutes';

const app: Application = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});


app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'SALUD360 - Task Tracker API',
    status: 'active',
    endpoints: {
      tasks: '/tasks'
    }
  });
});

app.use('/', taskRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    path: req.path
  });
});

// Manejo de errores global
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err.stack);
  
  res.status(500).json({
    error: 'Error interno del servidor',
    message: err.message
  });
});

export default app;
