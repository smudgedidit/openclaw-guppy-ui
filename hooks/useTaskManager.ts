import { useMemo, useState } from "react";
import type { TaskCard, TaskStatus } from "../types";

const seedTasks: TaskCard[] = [
  {
    id: "t1",
    title: "Route gateway events",
    description: "Normalize incoming WebSocket payloads.",
    status: "suggestions"
  },
  {
    id: "t2",
    title: "Token budget guard",
    description: "Clamp outgoing prompts to model limits.",
    status: "backlog"
  },
  {
    id: "t3",
    title: "CLI tool handoff",
    description: "Wire claude/codex/gemini dispatch hooks.",
    status: "in-progress"
  },
  {
    id: "t4",
    title: "Ackbar idle loop",
    description: "Sprite polish and palette tune.",
    status: "done"
  }
];

export const useTaskManager = () => {
  const [tasks, setTasks] = useState<TaskCard[]>(seedTasks);

  const moveTask = (id: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  };

  const addTask = (task: TaskCard) => {
    setTasks((prev) => [task, ...prev]);
  };

  const byStatus = useMemo(() => {
    return tasks.reduce<Record<TaskStatus, TaskCard[]>>(
      (acc, task) => {
        acc[task.status].push(task);
        return acc;
      },
      {
        suggestions: [],
        backlog: [],
        "in-progress": [],
        done: []
      }
    );
  }, [tasks]);

  return { tasks, byStatus, moveTask, addTask };
};
