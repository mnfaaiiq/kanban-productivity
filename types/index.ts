export type Priority = "low" | "medium" | "high";

export type Status = "todo" | "in-progress" | "review" | "done";

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  createdAt: string; // ISO date string
};

export type Column = {
  id: Status;
  title: string;
};
