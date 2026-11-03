import axios, { AxiosError } from "axios";
import type {
  TaskCreate,
  TaskUpdate,
  TaskRead,
  UserRead,
  UserCreate,
  ChatMessageRead,
  TaskFilters,
} from "../types";

const BASE = "http://localhost:8000";

const client = axios.create({
  baseURL: BASE,
  headers: { "Content-Type": "application/json" },
});

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  try {
    // Translate RequestInit -> axios config, keeping the call sites unchanged.
    const res = await client.request<T>({
      url: path,
      method: (options?.method as any) ?? "GET",
      data: options?.body,
      headers: options?.headers as Record<string, string> | undefined,
    });
    // axios already parses JSON; 204 gives `undefined` data.
    return res.data;
  } catch (e) {
    const err = e as AxiosError<{ detail?: string }>;
    const detail =
      err.response?.data?.detail ?? err.message ?? "Request failed";
    throw new Error(detail);
  }
}

// ─── Users ──────────────────────────────────────────────────────────────────

export const getUsers = (): Promise<UserRead[]> =>
  request("/api/v1/users");

export const createUser = (body: UserCreate): Promise<UserRead> =>
  request("/api/v1/users", { method: "POST", body: JSON.stringify(body) });

// ─── Tasks ──────────────────────────────────────────────────────────────────

export const getTasks = (
  userId: number,
  filters: TaskFilters = {}
): Promise<TaskRead[]> => {
  const params = new URLSearchParams({ user_id: String(userId) });
  if (filters.status) params.set("status", filters.status);
  if (filters.scope) params.set("scope", filters.scope);
  return request(`/api/v1/tasks?${params}`);
};

export const createTask = (body: TaskCreate): Promise<TaskRead> =>
  request("/api/v1/tasks", { method: "POST", body: JSON.stringify(body) });

export const updateTask = (
  taskId: number,
  userId: number,
  body: TaskUpdate
): Promise<TaskRead> =>
  request(`/api/v1/tasks/${taskId}?user_id=${userId}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });

export const deleteTask = (taskId: number, userId: number): Promise<void> =>
  request(`/api/v1/tasks/${taskId}?user_id=${userId}`, { method: "DELETE" });

// ─── Chat ───────────────────────────────────────────────────────────────────

export const getChatHistory = (
  userId: number,
  limit = 50
): Promise<ChatMessageRead[]> =>
  request(`/api/v1/chat/history?user_id=${userId}&limit=${limit}`);

export async function streamChat(
  userId: number,
  message: string,
  onToken: (token: string) => void,
  onComplete: () => void,
  onError: (err: string) => void
): Promise<void> {
  let response: Response;
  try {
    response = await fetch(`${BASE}/api/v1/chat/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, message }),
    });
  } catch {
    onError("Network error — is the server running?");
    return;
  }

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: "Stream failed" }));
    onError(err.detail ?? "Stream failed");
    return;
  }

  const reader = response.body?.getReader();
  if (!reader) { onError("No response body"); return; }

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";

    for (const chunk of events) {
      const match = chunk.match(/^event: (\w+)\ndata: (.*)$/s);
      if (!match) continue;
      const [, eventName, jsonPayload] = match;
      const data = JSON.parse(jsonPayload);
      if (eventName === "token") onToken(data.token);
      else if (eventName === "done") onComplete();
      else if (eventName === "error") onError(data.detail);
    }
  }
}