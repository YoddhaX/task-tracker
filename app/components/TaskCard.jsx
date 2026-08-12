import Link from "next/link";

export default function TaskCard({ task, onDelete, onToggle }) {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="meta">
        <span>{task.priority}</span>
        <span>{task.status}</span>
        <span>{task.dueDate || "No due date"}</span>
      </div>

      <div className="actions">
        <Link href={`/tasks/${task.id}`}>View</Link>

        <button onClick={() => onToggle(task.id)}>
          {task.status === "completed" ? "Mark Pending" : "Mark Complete"}
        </button>

        <button onClick={() => onDelete(task.id)} className="danger">
          Delete
        </button>
      </div>
    </div>
  );
}