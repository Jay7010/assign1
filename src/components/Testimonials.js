import React from "react";
import { motion } from "framer-motion";

export default function Testimonials() {
  const items = [
    { name: "Anita Rao", text: "NeoStudio transformed our onboarding flow — conversion up 21%!" },
    { name: "Vikram Singh", text: "Designs are pixel-perfect and the team shipped fast." },
    { name: "Sara Ali", text: "Great communication and very results-driven." },
  ];

  return (
    <section id="testimonials" className="py-20 bg-zinc-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-8">What clients say</h2>
        <div className="space-y-6">
          {items.map((t, idx) => (
            <motion.blockquote key={t.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }} className="rounded-xl border p-6 bg-white">
              <p className="text-zinc-700">“{t.text}”</p>
              <footer className="mt-4 text-sm text-zinc-500">{t.name}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
