export type AckbarState = "idle" | "thinking" | "working";

export type TaskStatus = "suggestions" | "backlog" | "in-progress" | "done";

export interface TaskCard {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
}

export interface ChatMessage {
  id: string;
  role: "user" | "guppy";
  content: string;
  timestamp: number;
}
