import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold mb-4">About NeoStudio</h2>
          <p className="text-zinc-600">We are a cross-functional team of designers and engineers that help companies craft beautiful digital products. We focus on clarity, performance and delightful micro-interactions.</p>
          <div className="mt-6 flex gap-4">
            <div className="rounded-lg border p-4">
              <p className="font-semibold">20+</p>
              <p className="text-sm text-zinc-500">Projects</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="font-semibold">10</p>
              <p className="text-sm text-zinc-500">Team Members</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="rounded-xl overflow-hidden shadow bg-gradient-to-br from-indigo-300 to-fuchsia-300 h-64" />
        </motion.div>
      </div>
    </section>
  );
}
