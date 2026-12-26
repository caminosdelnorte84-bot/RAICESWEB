import Image from "next/image";
import { collections } from "@/lib/data";

export default function Collections() {
  return (
    <section className="py-12 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <h3 className="text-xs font-bold tracking-widest text-zinc-400 text-center mb-6">COLECCIONES</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {collections.map((c) => (
            <a
              key={c.name}
              href="#"
              className="group relative rounded-xl overflow-hidden aspect-[4/5] bg-zinc-100"
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4">
                <p className="text-white text-lg font-black">{c.name}</p>
                <p className="text-white/80 text-xs font-semibold mt-1">Ver más →</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
