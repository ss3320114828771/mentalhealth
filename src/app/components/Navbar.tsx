"use client";
import Link from "next/link";

const links = [
  "/", "/about", "/introduction", "/technology",
  "/contact", "/directions", "/suggestions", "/customers"
];

export default function Navbar() {
  return (
    <nav className="flex flex-wrap justify-center gap-4 p-4 bg-black/40 backdrop-blur-md">
      {links.map((path) => (
        <Link
          key={path}
          href={path}
          className="px-4 py-2 rounded-xl bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 animate-pulse hover:scale-105 transition"
        >
          {path === "/" ? "Home" : path.replace("/", "").toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
