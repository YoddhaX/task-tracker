"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getTasks, saveTasks } from "@/lib/storage";

export default function TaskDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const allTasks = getTasks();
    setTasks(allTasks);
    setTask(allTasks.find((item) => item.id === id));
  }, [id]);

  function updateTask(e) {
    e.preventDefault();

    const updatedTasks = tasks.map((item) =>
      item.id === id ? task : item
    );

    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    setEditing(false);
  }

  function deleteTask() {
    const ok = confirm("Are you sure you want to delete this task?");
    if (!ok) return;

    const updatedTasks = tasks.filter((item) => item.id !== id);
    saveTasks(updatedTasks);
    router.push("/tasks");
  }

  if (!task) {
    return (
      <section className="card">
        <h1>Task not found</h1>
        <Link href="/tasks" className="btn">Back to Tasks</Link>
      </section>
    );
  }

  return (
    <section className="card">
      <Link href="/tasks">Back to Tasks</Link>

      {editing ? (
        <form onSubmit={updateTask} className="form">
          <input
            value={task.title}
            onChange={(e) => setTask({ ...task, title: e.target.value })}
            required
          />

          <textarea
            value={task.description}
            onChange={(e) =>
              setTask({ ...task, description: e.target.value })
            }
          />

          <select
            value={task.priority}
            onChange={(e) => setTask({ ...task, priority: e.target.value })}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select
            value={task.status}
            onChange={(e) => setTask({ ...task, status: e.target.value })}
          >
            <option value="pending">pending</option>
            <option value="completed">completed</option>
          </select>

          <input
            type="date"
            value={task.dueDate || ""}
            onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
          />

          <button type="submit">Save Changes</button>
        </form>
      ) : (
        <>
          <h1>{task.title}</h1>
          <p>{task.description}</p>
          <p><b>Status:</b> {task.status}</p>
          <p><b>Priority:</b> {task.priority}</p>
          <p><b>Due Date:</b> {task.dueDate || "No due date"}</p>
          <p><b>Created:</b> {new Date(task.createdAt).toLocaleDateString()}</p>

          <div className="actions">
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={deleteTask} className="danger">Delete</button>
          </div>
        </>
      )}
    </section>
  );
}