import { Router } from 'express';
import * as express from 'express';
import { ErrorCodes, TaskTrackerAPIError } from '../models';
import { completeTask, createTask, deleteTask, getAllTasks, getTaskById, updateTask } from '../service';
import { validateId } from '../utils';
import { validationsMiddleware } from '../middlewares';
import { taskValidationSchema } from './schemas';

const router = Router();

/**
 * GET /tasks
 * Lista todas las tareas (con filtro opcional por estado)
 */

router.get(
  '/tasks',
  async (req: express.Request, res:express.Response) => {
    try {
      const { completed } = req.body;
      const result = await getAllTasks(completed);
      return res.json(result);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR, message: error.message }));
      }
      return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR }));
    }
  }
);

/**
 * GET /tasks/:id
 * Obtiene una tarea por su ID
 */

router.get(
  '/tasks/:id', 
  async (req: express.Request, res:express.Response) => {
    try {
      const { valid, parsedId, error } = validateId(req.params.id);
      if (!valid || !parsedId) {
        return res.status(400).json({ error });
      }
      const result = await getTaskById(parsedId);
      return res.json(result);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR, message: error.message }));
      }
      return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR }));
    }
  }
);

/**
 * POST /tasks
 * Creat una tarea nueva
 * Body: { title: string, description: string }
 */
router.post(
  '/tasks',
  validationsMiddleware(taskValidationSchema.post.createTask),
  async (req: express.Request, res:express.Response) => {
    try {
      const filters = req.body;
      const result = await createTask(filters);
      return res.json(result);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR, message: error.message }));
      }
      return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR }));
    }
  }
);

/**
 * PUT /tasks/:id
 * Actualiza una tarea existente
 * Body: { title: string, description?: string }
 */
router.put(
  '/tasks/:id',
  validationsMiddleware(taskValidationSchema.put.updateTask),
  async (req: express.Request, res:express.Response) => {
    try {
      const { valid, parsedId, error } = validateId(req.params.id);
      if (!valid || !parsedId) {
        return res.status(400).json({ error });
      }
      const filters = req.body;
      const result = await updateTask(parsedId, filters);
      return res.json(result);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR, message: error.message }));
      }
      return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR }));
    }
  }
);

/**
 * PATCH /tasks/:id/complete
 * Marca una tarea como completada
 */
router.patch(
  '/tasks/:id/complete',
  async (req: express.Request, res:express.Response) => {
    try {
      const { valid, parsedId, error } = validateId(req.params.id);
      if (!valid || !parsedId) {
        return res.status(400).json({ error });
      }
      const result = await completeTask(parsedId);
      return res.json(result);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR, message: error.message }));
      }
      return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR }));
    }
  }
);

/**
 * DELETE /tasks/:id
 * Elimina una tarea
 */
router.delete(
  '/tasks/:id',
  async (req: express.Request, res:express.Response) => {
    try {
      const { valid, parsedId, error } = validateId(req.params.id);
      if (!valid || !parsedId) {
        return res.status(400).json({ error });
      }
      const result = await deleteTask(parsedId);
      if (!result) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }
      return res.json({ message: 'Tarea eliminada correctamente' });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR, message: error.message }));
      }
      return res.status(400).json(new TaskTrackerAPIError({ error_code: ErrorCodes.SERVER_ERROR }));
    }
  }
);

export default router;
