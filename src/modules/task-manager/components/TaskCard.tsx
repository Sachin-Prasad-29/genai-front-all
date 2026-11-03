import type { TaskRead, TaskType } from "../types";

const TYPE_CONFIG: Record<
  TaskType,
  { label: string; color: string; icon: string }
> = {
  todo: {
    label: "Todo",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    icon: "☑️",
  },
  reminder: {
    label: "Reminder",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    icon: "🔔",
  },
  event: {
    label: "Event",
    color: "bg-purple-50 text-purple-700 border-purple-200",
    icon: "📅",
  },
};

interface Props {
  task: TaskRead;
  onToggleStatus: (task: TaskRead) => void;
  onDelete: (task: TaskRead) => void;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function TaskCard({ task, onToggleStatus, onDelete }: Props) {
  const cfg = TYPE_CONFIG[task.task_type];
  const done = task.status === "completed";

  return (
    <div
      className={`group relative flex gap-4 p-4 bg-white rounded-xl border transition-all hover:shadow-md ${
        done ? "border-gray-100 opacity-70" : "border-gray-200"
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggleStatus(task)}
        className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
          done
            ? "bg-green-500 border-green-500 text-white"
            : "border-gray-300 hover:border-indigo-400"
        }`}
        title={done ? "Mark pending" : "Mark complete"}
      >
        {done && (
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 flex-wrap">
          <span className={`text-sm font-medium ${done ? "line-through text-gray-400" : "text-gray-800"}`}>
            {task.title}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${cfg.color}`}>
            {cfg.icon} {cfg.label}
          </span>
        </div>

        {task.description && (
          <p className="mt-1 text-sm text-gray-500 truncate">{task.description}</p>
        )}

        <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-400">
          {task.scheduled_at && (
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {formatDate(task.scheduled_at)}
            </span>
          )}
          {task.completed_at && (
            <span className="flex items-center gap-1 text-green-500">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Done {formatDate(task.completed_at)}
            </span>
          )}
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={() => onDelete(task)}
        className="opacity-0 group-hover:opacity-100 flex-shrink-0 p-1 text-gray-300 hover:text-red-500 transition-all"
        title="Delete task"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  );
}

