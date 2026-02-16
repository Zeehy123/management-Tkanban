export type Priority = "LOW" | "MED" | "HIGH";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority?: Priority;
  dueDate?: string;
  columnId: string;
  createdAt: string;
}
