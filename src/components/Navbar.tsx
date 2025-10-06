"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-center bg-orange-300 p-4 shadow-lg">
      <ul className="flex gap-8 text-lg font-semibold">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/products">Products</Link></li>
        <li><Link href="/gallery">Gallery</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}