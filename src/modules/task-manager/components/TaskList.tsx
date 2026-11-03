import TaskCard from "./TaskCard";
import type { TaskRead } from "../types";

interface Props {
  tasks: TaskRead[];
  loading: boolean;
  error: string | null;
  onToggleStatus: (task: TaskRead) => void;
  onDelete: (task: TaskRead) => void;
}

export default function TaskList({ tasks, loading, error, onToggleStatus, onDelete }: Props) {
  if (loading) {
    return (
      <div className="flex flex-col gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-4xl mb-3">⚠️</div>
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );
  }

  if (!tasks.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <p className="text-gray-500 font-medium">No tasks found</p>
        <p className="text-sm text-gray-400 mt-1">Add one above or ask the AI assistant!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

