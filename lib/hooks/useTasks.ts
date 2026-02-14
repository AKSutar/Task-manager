'use client';

import { useState, useEffect } from 'react';
import { Task, CreateTaskInput, TaskStatus } from '@/types/task';
import { taskStorage } from '@/lib/taskStorage';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadedTasks = taskStorage.getTasks();
    setTasks(loadedTasks);
    setIsLoading(false);
  }, []);

  const createTask = (input: CreateTaskInput) => {
    const newTask = taskStorage.createTask(input);
    setTasks(prev => [...prev, newTask]);
  };

  const updateTaskStatus = (id: string, status: TaskStatus) => {
    const updated = taskStorage.updateTask(id, { status });
    if (updated) {
      setTasks(prev => 
        prev.map(task => task.id === id ? updated : task)
      );
    }
  };

  const deleteTask = (id: string) => {
    const success = taskStorage.deleteTask(id);
    if (success) {
      setTasks(prev => prev.filter(task => task.id !== id));
    }
  };

  return {
    tasks,
    isLoading,
    createTask,
    updateTaskStatus,
    deleteTask,
  };
};
