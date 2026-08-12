"use client";

import { useEffect, useState } from "react";
import TaskCard from "@/components/TaskCard";
import { getTasks, saveTasks } from "@/lib/storage";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "pending",
    dueDate: ""
  });

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(e) {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Task title is required");
      return;
    }

    const newTask = {
      ...form,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };

    setTasks([newTask, ...tasks]);

    setForm({
      title: "",
      description: "",
      priority: "Medium",
      status: "pending",
      dueDate: ""
    });
  }

  function deleteTask(id) {
    const ok = confirm("Are you sure you want to delete this task?");
    if (ok) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "completed" ? "pending" : "completed"
            }
          : task
      )
    );
  }

  const completed = tasks.filter((task) => task.status === "completed").length;
  const pending = tasks.length - completed;

  return (
    <>
      <h1>All Tasks</h1>

      <div className="stats">
        <div>Total: {tasks.length}</div>
        <div>Completed: {completed}</div>
        <div>Pending: {pending}</div>
      </div>

      <form onSubmit={addTask} className="form">
        <input
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Task description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />

        <button type="submit">Add Task</button>
      </form>

      <div className="grid">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />
        ))}
      </div>
    </>
  );
}