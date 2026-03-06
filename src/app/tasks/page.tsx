'use client';

import { useEffect, useState } from 'react';
import { Task } from './types';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch('/tasks.json');
        if (!response.ok) {
          throw new Error('Failed to fetch tasks');
        }
        const data = await response.json();
        setTasks(data.tasks);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    }
    fetchTasks();
  }, []);

  import { TaskBoard } from './TaskBoard';

// ... (keep the existing state and useEffect logic)

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Task Board</h1>
      {loading && <p>Loading tasks...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && <TaskBoard tasks={tasks} />}
    </div>
  );
}
