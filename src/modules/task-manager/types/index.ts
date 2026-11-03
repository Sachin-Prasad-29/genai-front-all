export type TaskType = "todo" | "reminder" | "event";
export type TaskStatus = "pending" | "completed";
export type TaskScope = "this_week" | "upcoming";

export interface TaskRead {
  id: number;
  user_id: number;
  title: string;
  description?: string | null;
  task_type: TaskType;
  scheduled_at?: string | null;
  status: TaskStatus;
  created_at: string;
  updated_at: string;
  completed_at?: string | null;
}

export interface TaskCreate {
  user_id: number;
  title: string;
  description?: string | null;
  task_type?: TaskType;
  scheduled_at?: string | null;
}

export interface TaskUpdate {
  title?: string | null;
  description?: string | null;
  task_type?: TaskType | null;
  scheduled_at?: string | null;
  status?: TaskStatus | null;
}

export interface UserRead {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface UserCreate {
  name: string;
  email: string;
}

export interface ChatMessageRead {
  id: number;
  user_id: number;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export interface TaskFilters {
  status?: TaskStatus;
  scope?: TaskScope;
}

