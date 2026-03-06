import { Task } from '../types';

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  const getAssigneeColor = (assignee: string) => {
    switch (assignee) {
      case 'Caiu':
        return 'bg-cyan-600';
      case 'Cleo':
        return 'bg-orange-600';
      case 'Shree':
        return 'bg-purple-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <div className="bg-gray-700 p-4 rounded-md border border-gray-600">
      <p className="mb-2">{task.content}</p>
      <div className="flex justify-end">
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${getAssigneeColor(
            task.assignee
          )}`}
        >
          {task.assignee}
        </span>
      </div>
    </div>
  );
};
