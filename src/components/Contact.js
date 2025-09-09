import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 md:px-20 bg-zinc-900 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold mb-4">Jairaj Kupala</h2>
        <p className="mb-6">jairaj7317@gmail.com</p>
        <p className="text-sm text-zinc-400">© {new Date().getFullYear()} NeoStudio — Demo assignment</p>
      </div>
    </section>
  );
}
