import { useState, useEffect, useCallback } from "react";
import * as api from "../api/taskManagerApi";
import type { TaskRead, UserRead, TaskFilters, TaskCreate, TaskUpdate } from "../types";

// ─── Users hook ──────────────────────────────────────────────────────────────

export function useUsers() {
  const [users, setUsers] = useState<UserRead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setUsers(await api.getUsers());
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  return { users, loading, error, refetch: fetchUsers };
}

// ─── Tasks hook ──────────────────────────────────────────────────────────────

export function useTasks(userId: number | null, filters: TaskFilters = {}) {
  const [tasks, setTasks] = useState<TaskRead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      setTasks(await api.getTasks(userId, filters));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [userId, filters.status, filters.scope]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const addTask = async (body: Omit<TaskCreate, "user_id">) => {
    if (!userId) return;
    const created = await api.createTask({ ...body, user_id: userId });
    setTasks((prev) => [created, ...prev]);
    return created;
  };

  const patchTask = async (taskId: number, update: TaskUpdate) => {
    if (!userId) return;
    const updated = await api.updateTask(taskId, userId, update);
    setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
    return updated;
  };

  const removeTask = async (taskId: number) => {
    if (!userId) return;
    await api.deleteTask(taskId, userId);
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  return { tasks, loading, error, refetch: fetchTasks, addTask, patchTask, removeTask };
}

