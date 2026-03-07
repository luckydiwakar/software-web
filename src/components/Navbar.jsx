import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Our Works", href: "#works" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-4 md:px-6">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-3 shadow-[0_12px_28px_-20px_rgba(2,132,199,0.45)] backdrop-blur-md md:px-7">
        <a href="#" className="text-2xl font-bold tracking-tight text-slate-900">
          <span className="text-cyan-600">Zaa</span>rix
        </a>

        <ul className="hidden items-center gap-7 text-sm font-semibold text-slate-700 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="transition hover:text-cyan-700"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="inline-flex rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700 md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mx-auto mt-2 w-full max-w-7xl rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_34px_-22px_rgba(2,132,199,0.55)] md:hidden">
          <ul className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block rounded-xl px-3 py-2 transition hover:bg-cyan-50 hover:text-cyan-700"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
