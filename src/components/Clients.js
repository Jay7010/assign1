import React from "react";
import { motion } from "framer-motion";

export default function Clients() {
  const logos = new Array(8).fill(0).map((_, i) => `Client ${i+1}`);
  return (
    <section id="clients" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8">Trusted by</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {logos.map((l) => (
            <motion.div key={l} whileHover={{ scale: 1.03 }} className="rounded-lg border p-4 flex items-center justify-center bg-white">
              <span className="text-sm text-zinc-500">{l}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
