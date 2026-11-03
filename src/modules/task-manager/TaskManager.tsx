import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useUsers } from "./hooks/useTasks";
import { useTasks } from "./hooks/useTasks";
import UserSwitcher from "./components/UserSwitcher";
import TaskFiltersBar from "./components/TaskFilters";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal";
import ChatPanel from "./components/ChatPanel";
import type { TaskFilters, TaskRead } from "./types";

type Tab = "tasks" | "chat";

export default function TaskManager() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("tasks");
  const [activeUserId, setActiveUserId] = useState<number | null>(null);
  const [filters, setFilters] = useState<TaskFilters>({});
  const [showAddModal, setShowAddModal] = useState(false);

  const { users, loading: usersLoading } = useUsers();

  // Set first user as default when loaded
  const resolvedUserId =
    activeUserId ?? (users.length > 0 ? users[0].id : null);

  const { tasks, loading, error, addTask, patchTask, removeTask, refetch } =
    useTasks(resolvedUserId, filters);

  const handleToggleStatus = useCallback(
    async (task: TaskRead) => {
      await patchTask(task.id, {
        status: task.status === "pending" ? "completed" : "pending",
      });
    },
    [patchTask]
  );

  const handleDelete = useCallback(
    async (task: TaskRead) => {
      if (confirm(`Delete "${task.title}"?`)) {
        await removeTask(task.id);
      }
    },
    [removeTask]
  );

  const pendingCount = tasks.filter((t) => t.status === "pending").length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-4">
          {/* Back */}
          <button
            onClick={() => navigate("/")}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition"
            title="Back to home"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xl">✅</span>
            <h1 className="text-lg font-bold text-gray-800">Task Manager</h1>
            {pendingCount > 0 && (
              <span className="text-xs font-semibold px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full">
                {pendingCount} pending
              </span>
            )}
          </div>

          <div className="ml-auto flex items-center gap-4">
            {usersLoading ? (
              <div className="w-28 h-8 bg-gray-100 rounded-lg animate-pulse" />
            ) : (
              <UserSwitcher
                users={users}
                activeUserId={resolvedUserId}
                onSelect={setActiveUserId}
              />
            )}
          </div>
        </div>
      </header>

      {/* Tab navigation */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-0">
            {(["tasks", "chat"] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors capitalize ${
                  activeTab === tab
                    ? "border-indigo-600 text-indigo-700"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab === "tasks" ? "📋 Tasks" : "🤖 AI Assistant"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {activeTab === "tasks" && (
          <div className="flex flex-col gap-5">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TaskFiltersBar filters={filters} onChange={setFilters} />

              <button
                onClick={() => setShowAddModal(true)}
                disabled={!resolvedUserId}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Task
              </button>
            </div>

            {/* Task list */}
            {!resolvedUserId ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="text-5xl mb-4">👤</div>
                <p className="text-gray-500 font-medium">No users found</p>
                <p className="text-sm text-gray-400 mt-1">Make sure the API server is running.</p>
              </div>
            ) : (
              <TaskList
                tasks={tasks}
                loading={loading}
                error={error}
                onToggleStatus={handleToggleStatus}
                onDelete={handleDelete}
              />
            )}
          </div>
        )}

        {activeTab === "chat" && (
          <div className="h-[calc(100vh-180px)]">
            <ChatPanel userId={resolvedUserId} onTasksChanged={refetch} />
          </div>
        )}
      </main>

      {/* Add Task Modal */}
      {showAddModal && resolvedUserId && (
        <AddTaskModal
          userId={resolvedUserId}
          onAdd={addTask}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
