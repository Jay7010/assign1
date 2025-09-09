import React from "react";
import { motion } from "framer-motion";

export default function Work() {
  return (
    <section id="work" className="py-24 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8">Selected Work</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map((i) => (
            <motion.article key={i} whileHover={{ y: -6 }} className="rounded-xl border p-6 bg-white">
              <div className="h-40 rounded-lg bg-gradient-to-br from-indigo-400 to-fuchsia-400 mb-4" />
              <h3 className="font-semibold">Project {i}</h3>
              <p className="text-sm text-zinc-500 mt-2">Brief description of project {i}.</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
