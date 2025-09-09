import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const words = useMemo(() => ["Design", "Strategy", "Engineering"], []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((p) => (p + 1) % words.length), 2500);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <section id="top" className="relative isolate overflow-hidden pt-20">
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-amber-400 opacity-15"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-28">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs">Award-winning digital studio</span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-4xl md:text-6xl font-semibold">
              We craft delightful products for <br className="hidden sm:block" />
              <span className="ml-2 inline-block rounded-md bg-zinc-900 text-white px-2 py-1 text-lg">{words[index]}</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 max-w-xl text-zinc-600">
              A multidisciplinary team helping brands ship premium web & mobile experiences that move metrics and feel magical.
            </motion.p>

            <div className="mt-8 flex gap-4">
              <button onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })} className="rounded-2xl bg-zinc-900 text-white px-5 py-3">
                See our work
              </button>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="rounded-2xl border px-5 py-3">
                Start a project
              </button>
            </div>
          </div>

          <div className="md:col-span-5">
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border p-5 bg-white shadow">
              <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-indigo-300 via-fuchsia-300 to-amber-200" />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Featured Case Study</p>
                  <p className="text-xs text-zinc-500">Revamping a fintech onboarding flow → +21% conversion</p>
                </div>
                <button onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })} className="rounded-xl border px-3 py-2 text-xs">Explore</button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
