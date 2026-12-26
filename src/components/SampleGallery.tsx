import { tazas } from "@/lib/data";
import ProductCard from "./ProductCard";

export default function SampleGallery() {
  return (
    <section className="py-16 bg-zinc-50 border-y border-zinc-100">
      <div className="mx-auto max-w-6xl px-4">
        <h3 className="text-sm font-bold tracking-widest text-zinc-500 text-center mb-8 uppercase">
          Galería de Muestras: Tazas
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {tazas.map((taza) => (
            <ProductCard key={taza.name} product={taza} />
          ))}
        </div>
      </div>
    </section>
  );
}
