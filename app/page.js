import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero">
      <h1>Task Tracker</h1>
      <p>Manage tasks with CRUD, dynamic routing, and localStorage.</p>

      <Link href="/tasks" className="btn">
        Open Tasks
      </Link>
    </section>
  );
}