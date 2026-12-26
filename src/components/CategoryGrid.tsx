import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";

export default function CategoryGrid() {
  return (
    <section className="py-10 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-4 gap-4 sm:gap-6 md:grid-cols-8">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={`/categorias/${c.slug}`}
              className="group flex flex-col items-center gap-2"
            >
              <div className="relative w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-2 ring-zinc-200 group-hover:ring-orange-500 transition-all">
                <Image src={c.image} alt={`Categoría ${c.name}`} fill sizes="80px" className="object-cover" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold tracking-wide text-zinc-700 group-hover:text-orange-500 text-center">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
