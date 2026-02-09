export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
  updatedAt?: Date;
}

export interface CreateTaskDTO {
  title: string;
  description?: string;
}

export interface UpdateTaskDTO {
  title: string;
  description?: string;
}

export class TaskModel {
  private tasks: Task[] = [];
  private nextId: number = 1;

  create(data: CreateTaskDTO): Task {
    const task: Task = {
      id: this.nextId++,
      title: data.title.trim(),
      description: data.description?.trim() || '',
      completed: false,
      createdAt: new Date()
    };

    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return [...this.tasks]; // Retorna una copia para evitar mutaciones
  }

  findByCompleted(completed: boolean): Task[] {
    return this.tasks.filter(task => task.completed === completed);
  }

  findById(id: number): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  update(id: number, data: UpdateTaskDTO): Task | undefined {
    const task = this.findById(id);
    
    if (!task) {
      return undefined;
    }

    task.title = data.title.trim();
    task.description = data.description?.trim() || '';
    task.updatedAt = new Date();

    return task;
  }

  markAsCompleted(id: number): Task | undefined {
    const task = this.findById(id);
    
    if (!task) {
      return undefined;
    }

    if (task.completed) {
      return task;
    }

    task.completed = true;
    task.completedAt = new Date();

    return task;
  }

  delete(id: number): boolean {
    const index = this.tasks.findIndex(task => task.id === id);
    
    if (index === -1) {
      return false;
    }

    this.tasks.splice(index, 1);
    return true;
  }

  count(): number {
    return this.tasks.length;
  }
}

export const taskModel = new TaskModel();
