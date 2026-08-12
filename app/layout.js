import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Task Tracker",
  description: "Next.js task tracker"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}