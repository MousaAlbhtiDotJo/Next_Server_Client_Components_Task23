"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navigation() {
  const router = useRouter();

  return (
    <nav style={{ padding: "1rem", backgroundColor: "#e0e0e0", display: "flex", gap: "15px" }}>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/about">About</Link>
      <Link href="/articles">Articles</Link>

      <button 
        onClick={() => router.push("/news")}
        style={{ cursor: "pointer", backgroundColor: "#333", color: "white", padding: "5px 10px", border: "none" }}
      >
        Go to News (Router Push)
      </button>
    </nav>
  );
}