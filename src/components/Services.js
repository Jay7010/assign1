import React from "react";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    { title: "UI/UX Design", desc: "Crafting beautiful and usable interfaces." },
    { title: "Web Development", desc: "Building fast and scalable web apps." },
    { title: "Mobile Apps", desc: "Creating engaging mobile experiences." },
  ];

  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8">Services</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <motion.div key={s.title} whileHover={{ y: -6 }} className="rounded-xl border p-6 bg-white">
              <h3 className="font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-zinc-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
