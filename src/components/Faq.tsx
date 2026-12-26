"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-12 bg-white">
      <div className="mx-auto max-w-2xl px-4">
        <h3 className="text-xl sm:text-2xl font-black text-zinc-900 text-center mb-8">
          Preguntas frecuentes
        </h3>
        <div className="space-y-2">
          {faqs.map((f, i) => (
            <div key={i} className="border border-zinc-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-sm text-zinc-800 hover:bg-zinc-50"
              >
                {f.q}
                <span className="text-orange-500 font-black text-lg ml-3">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <p className="px-4 pb-4 text-sm text-zinc-600 leading-relaxed">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
