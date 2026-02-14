'use client';

import { useTasks } from '@/lib/hooks/useTasks';
import TaskForm from './_components/TaskForm';
import TaskList from './_components/TaskList';

export default function Home() {
  const { tasks, isLoading, createTask, updateTaskStatus, deleteTask } = useTasks();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading tasks...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Task Manager
        </h1>
        
        <TaskForm onSubmit={createTask} />
        <TaskList 
          tasks={tasks}
          onStatusChange={updateTaskStatus}
          onDelete={deleteTask}
        />
      </div>
    </main>
  );
}
