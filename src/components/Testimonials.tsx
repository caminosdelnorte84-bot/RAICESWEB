"use client";

import { useState } from "react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const pages = Math.ceil(testimonials.length / perPage);
  const slice = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="py-12 bg-zinc-50">
      <div className="mx-auto max-w-5xl px-4">
        <h3 className="text-xl sm:text-2xl font-black text-zinc-900 text-center mb-8">
          Lo dicen quienes ya tienen la suya
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {slice.map((t) => (
            <div key={t.name} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-black">
                  {t.name[0]}
                </div>
                <p className="font-bold text-zinc-800 text-sm">{t.name}</p>
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            aria-label="Anterior"
            onClick={() => setPage((p) => (p - 1 + pages) % pages)}
            className="w-9 h-9 rounded-full bg-white shadow text-zinc-700 hover:text-orange-500"
          >
            ‹
          </button>
          <span className="text-xs font-semibold text-zinc-500">
            {page + 1} / {pages}
          </span>
          <button
            aria-label="Siguiente"
            onClick={() => setPage((p) => (p + 1) % pages)}
            className="w-9 h-9 rounded-full bg-white shadow text-zinc-700 hover:text-orange-500"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
