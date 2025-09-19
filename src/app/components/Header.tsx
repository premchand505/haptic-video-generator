"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi"; // hamburger + close icons

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="fixed w-full top-0 z-[100] bg-gradient-to-b to-black-950 from-black-900 flex justify-between items-center p-4 shadow-md">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src="/fitnessedge.svg" alt="Logo" width={40} height={40} />
          <h1 className="font-bold text-transparent bg-gradient-to-b from-white-50 to-white-300
           bg-clip-text text-2xl">HapticVideo</h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 text-white font-medium">
          <Link href="/">Home</Link>
          
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(true)}
        >
          <FiMenu />
        </button>
      </header>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-[99]" onClick={() => setIsOpen(false)} />
      )}

      {/* Sidebar Menu */}
      <aside
        className={`fixed top-0 right-0 h-full w-64 bg-black text-white z-[100] transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/20">
          <h2 className="text-lg font-bold">Menu</h2>
          <button onClick={() => setIsOpen(false)} className="text-2xl">
            <FiX />
          </button>
        </div>
        <nav className="flex flex-col gap-4 p-4 text-lg font-medium">
          <Link href="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
         
        </nav>
      </aside>
    </>
  );
}
