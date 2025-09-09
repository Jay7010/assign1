import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = ["work", "services", "about", "clients", "testimonials", "contact"];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeAndScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`flex h-16 items-center justify-between`}>
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-400 animate-spin-slow" />
            <span className="text-lg font-semibold">NeoStudio</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {LINKS.map((l, i) => (
              <button
                key={l}
                onClick={() => closeAndScroll(l)}
                className="text-sm font-medium text-zinc-800/90 hover:text-black transition"
              >
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </button>
            ))}
            <button onClick={() => closeAndScroll("contact")} className="ml-2 rounded-xl border px-4 py-2 text-sm">
              Start a project
            </button>
          </nav>

          {/* mobile toggle */}
          <div className="md:hidden">
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
              onClick={() => setIsOpen((s) => !s)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-40 bg-black/30"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-400" />
                  <span className="font-semibold">NeoStudio</span>
                </div>
                <button onClick={() => setIsOpen(false)} aria-label="Close">✕</button>
              </div>

              <div className="flex flex-col gap-4">
                {LINKS.map((l) => (
                  <button key={l} onClick={() => closeAndScroll(l)} className="text-lg text-left">
                    {l.charAt(0).toUpperCase() + l.slice(1)}
                  </button>
                ))}

                <button onClick={() => closeAndScroll("contact")} className="mt-4 rounded-xl border px-4 py-3 text-left">
                  Start a project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
