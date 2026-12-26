"use client";

import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/data";
import Image from "next/image";

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = heroSlides[idx];

  return (
    <section className="relative bg-zinc-100 overflow-hidden">
      <div className="relative h-[420px] sm:h-[520px] md:h-[580px]">
        {heroSlides.map((s, i) => (
          <Image
            key={i}
            src={s.image}
            alt="Carrusel"
            fill
            sizes="100vw"
            loading="eager"
            className={`object-cover transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`}
            style={{ objectPosition: "center" }}
          />
        ))}

        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="bg-black/35 backdrop-blur-sm rounded-lg px-8 sm:px-14 py-8 sm:py-10 text-center max-w-xl">
            <h2 className="text-white text-2xl sm:text-4xl font-black tracking-tight drop-shadow-lg">
              {slide.title}
            </h2>
            {slide.subtitle && (
              <p className="text-white/90 text-sm sm:text-base mt-3 max-w-md mx-auto">{slide.subtitle}</p>
            )}
            <a
              href="#novedades"
              className="inline-block mt-5 bg-white text-zinc-900 text-xs sm:text-sm font-bold px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-colors"
            >
              {slide.cta}
            </a>
          </div>
        </div>

        <button
          aria-label="Anterior"
          onClick={() => setIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 text-zinc-800 flex items-center justify-center text-lg hover:bg-white"
        >
          ‹
        </button>
        <button
          aria-label="Siguiente"
          onClick={() => setIdx((i) => (i + 1) % heroSlides.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 text-zinc-800 flex items-center justify-center text-lg hover:bg-white"
        >
          ›
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm font-semibold bg-black/40 px-3 py-1 rounded-full">
          {idx + 1} / {heroSlides.length}
        </div>
      </div>
    </section>
  );
}
