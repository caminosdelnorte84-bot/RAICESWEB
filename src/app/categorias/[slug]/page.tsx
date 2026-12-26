import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import { categories, categoryTitles, byCategory } from "@/lib/data";

type Params = { slug: string };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = await params;
  const title = categoryTitles[p.slug] ?? "Categoría";
  return {
    title: `${title} | Ráiz Creativa`,
    description: `Comprá ${title.toLowerCase()} con estampa DTG en Ráiz Creativa. 3 cuotas sin interés y envío gratis desde $80.000.`,
  };
}

export default function CategoriaPage({ params }: { params: Promise<Params> }) {
  const { slug } = React.use(params);
  if (!categoryTitles[slug]) notFound();

  const title = categoryTitles[slug];
  const products = byCategory(slug);
  const otras = categories.filter((c) => c.slug !== slug);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Header />

      {/* Breadcrumb + título */}
      <div className="bg-white border-b border-zinc-100">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <nav className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-4">
            <Link href="/" className="hover:text-orange-500 transition-colors">Inicio</Link>
            <span className="mx-2 text-zinc-300">/</span>
            <span className="text-zinc-900">{title}</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-zinc-950">{title}</h1>
          <p className="text-lg text-zinc-600 mt-4 max-w-lg">
            {products.length} producto{products.length !== 1 && "s"} · {slug === 'tazas'
              ? "Tazas importadas de calidad premium."
              : "Colección exclusiva de estampa DTG sobre algodón peinado 100%."}
          </p>
        </div>
      </div>

      {/* Grilla de la categoría */}
      <section className="py-10 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          {products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {products.map((p) => (
                <ProductCard key={p.name} product={p} />
              ))}
            </div>
          ) : (
            <EmptyCategory title={title} />
          )}
        </div>
      </section>

      {/* Otras categorías */}
      <section className="py-12 bg-zinc-50 border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-4">
          <h3 className="text-xs font-bold tracking-widest text-zinc-400 text-center mb-6">
            OTRAS CATEGORÍAS
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {otras.map((c) => (
              <Link
                key={c.slug}
                href={`/categorias/${c.slug}`}
                className="group flex items-center gap-3 bg-white border border-zinc-100 rounded-xl p-3 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 shrink-0 rounded-full overflow-hidden ring-2 ring-zinc-200 group-hover:ring-orange-500 transition-all">
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-800 group-hover:text-orange-500">{c.name}</p>
                  <p className="text-[11px] text-zinc-400">Ver más →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function EmptyCategory({ title }: { title: string }) {
  return (
    <div className="text-center py-16 bg-zinc-50 rounded-2xl border border-dashed border-zinc-300">
      <p className="text-5xl mb-4">🛠️</p>
      <h2 className="text-xl font-black text-zinc-800">Todavía estamos cargando {title.toLowerCase()}</h2>
      <p className="text-sm text-zinc-500 mt-2 max-w-sm mx-auto">
        En unos días llegan las novedades de {title.toLowerCase()}. Mientras tanto, mirá lo que ya hay.
      </p>
      <Link
        href="/"
        className="inline-block mt-6 bg-zinc-900 text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-orange-500 transition-colors"
      >
        Ver todo el catálogo
      </Link>
    </div>
  );
}
