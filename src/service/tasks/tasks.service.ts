import { CreateTaskDTO, taskModel, UpdateTaskDTO } from "../../models";

export const getAllTasks = async (completed?: string) => {
  try {
    let tasks;

    if (completed !== undefined) {
      const isCompleted = completed === 'true';
      tasks = taskModel.findByCompleted(isCompleted);
    } else {
      tasks = taskModel.findAll();
    }

    return {
      count: tasks.length,
      tasks
    };
  } catch (error) {
    console.error('Error getting all tasks:', error);
    throw new Error(error as string);
  }
};

export const getTaskById = async (id: number) => {
  try {
    const task = taskModel.findById(id);
    if (!task) {
      throw new Error('Tarea no encontrada');
    }
    return task;
  } catch (error) {
    console.error('Error getting task by ID:', error);
    throw new Error(error as string);
  }
};

export const createTask = async (data: CreateTaskDTO) => {
  try {
    const taskData: CreateTaskDTO = {
      title: data.title,
      description: data.description
    };

    const task = taskModel.create(taskData);

    return task;
  } catch (error) {
    console.error('Error creating task:', error);
    throw new Error(error as string);
  }
};

export const updateTask = async (id: number, data: Partial<CreateTaskDTO>) => {
  try {
    const taskData: UpdateTaskDTO = {
      title: data.title as string,
      description: data.description
    };
    const task = taskModel.update(id, taskData);
    if (!task) {
      throw new Error('Tarea no encontrada');
    }
    return task;
  } catch (error) {
    console.error('Error updating task:', error);
    throw new Error(error as string);
  }
};

export const completeTask = async (id: number) => {
  try {
    const task = taskModel.findById(id);

    if (!task) {
      throw new Error('Tarea no encontrada');
    }

    if (task.completed) {
      throw new Error('La tarea ya está completada');
    }

    const updatedTask = taskModel.markAsCompleted(id);

    return updatedTask;
  } catch (error) {
    console.error('Error completing task:', error);
    throw new Error(error as string);
  }
};

export const deleteTask = async (id: number) => {
  try {
    const deleted = taskModel.delete(id);
    if (!deleted) {
      throw new Error('Tarea no encontrada');
    }
    return { message: 'Tarea eliminada exitosamente' };
  } catch (error) {
    console.error('Error deleting task:', error);
    throw new Error(error as string);
  }
};