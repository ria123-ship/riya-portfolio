"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/content/site";

const items = [
  ["Home", "#home"], ["About", "#about"], ["Experience", "#experience"], ["Skills", "#skills"],
  ["Projects", "#projects"], ["Certifications", "#certifications"], ["Services", "#services"], ["Contact", "#contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-lg">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center gap-3 px-5">
        <a href="#home" className="mr-auto text-lg font-extrabold">{site.name}</a>
        <ul className="hidden items-center gap-5 lg:flex">
          {items.map(([l, h]) => (
            <li key={h}><a href={h} className="text-sm font-medium text-mu hover:text-tx">{l}</a></li>
          ))}
        </ul>
        {site.links.resume && (
          <a href={site.links.resume} download className="btn btn-p hidden sm:inline-flex">Download Resume</a>
        )}
        <ThemeToggle />
        <button className="grid h-10 w-10 place-items-center rounded-lg border border-line lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="border-t border-line bg-bg2 px-5 py-4 lg:hidden">
            {items.map(([l, h]) => (
              <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-2 text-sm font-medium">{l}</a></li>
            ))}
            {site.links.resume && <li><a href={site.links.resume} download className="block py-2 text-sm font-bold text-a">Download Resume</a></li>}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
