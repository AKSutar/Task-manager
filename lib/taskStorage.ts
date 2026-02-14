import { Task, CreateTaskInput } from '@/types/task';

const STORAGE_KEY = 'tasks';

export const taskStorage = {
  getTasks: (): Task[] => {
    if (typeof window === 'undefined') return [];
    
    try {
      const tasks = localStorage.getItem(STORAGE_KEY);
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error('Error reading tasks:', error);
      return [];
    }
  },

  saveTasks: (tasks: Task[]): void => {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  },

  createTask: (input: CreateTaskInput): Task => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const tasks = taskStorage.getTasks();
    tasks.push(newTask);
    taskStorage.saveTasks(tasks);
    
    return newTask;
  },

  updateTask: (id: string, updates: Partial<Task>): Task | null => {
    const tasks = taskStorage.getTasks();
    const index = tasks.findIndex(task => task.id === id);
    
    if (index === -1) return null;

    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    taskStorage.saveTasks(tasks);
    return tasks[index];
  },

  deleteTask: (id: string): boolean => {
    const tasks = taskStorage.getTasks();
    const filtered = tasks.filter(task => task.id !== id);
    
    if (filtered.length === tasks.length) return false;
    
    taskStorage.saveTasks(filtered);
    return true;
  },
};
