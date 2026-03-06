'use client';

import { Task } from '../types';
import { TaskCard } from './TaskCard';

interface TaskBoardProps {
  tasks: Task[];
}

export const TaskBoard = ({ tasks }: TaskBoardProps) => {
  const columns = ['Backlog', 'Todo', 'In Progress', 'Done'];

  return (
    <div className="grid grid-cols-4 gap-4">
      {columns.map((status) => (
        <div key={status} className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-bold mb-4 text-center">{status}</h2>
          <div className="space-y-4">
            {tasks
              .filter((task) => task.status === status)
              .map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};
