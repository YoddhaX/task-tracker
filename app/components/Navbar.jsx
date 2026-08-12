import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="logo">Task Tracker</Link>

      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/tasks">Tasks</Link>
        <Link href="/about">About</Link>
      </div>
    </nav>
  );
}