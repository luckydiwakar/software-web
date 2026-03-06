import React, { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between fixed top-0 z-50">

      {/* Logo */}
      <div className="text-2xl font-bold">
        <span className="text-green-500">Zaa</span>rix
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-gray-700 font-medium">

        <li>
          <a href="#" className="hover:text-green-500">Home</a>
        </li>

        <li>
          <a href="#about" className="hover:text-green-500">About</a>
        </li>

        <li>
          <a href="#services" className="hover:text-green-500">Services</a>
        </li>

        <li>
          <a href="#products" className="hover:text-green-500">Products</a>
        </li>

        <li>
          <a href="#works" className="hover:text-green-500">Our Works</a>
        </li>

        <li>
          <a href="#contact" className="hover:text-green-500">Contact</a>
        </li>

      </ul>

      {/* Mobile Menu Button */}
      <div
        className="md:hidden text-2xl cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center gap-6 py-6 md:hidden">

          <li><a href="#" onClick={()=>setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={()=>setMenuOpen(false)}>About</a></li>
          <li><a href="#services" onClick={()=>setMenuOpen(false)}>Services</a></li>
          <li><a href="#products" onClick={()=>setMenuOpen(false)}>Products</a></li>
          <li><a href="#works" onClick={()=>setMenuOpen(false)}>Our Works</a></li>
          <li><a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a></li>

        </ul>
      )}

    </nav>
  );
}