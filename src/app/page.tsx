import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import SampleGallery from "@/components/SampleGallery";
import ProductCard from "@/components/ProductCard";
import CtaBanner from "@/components/CtaBanner";
import Collections from "@/components/Collections";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { supabase } from "@/lib/supabase";
import { Product } from "@/lib/data";

function ProductGrid({ title, items }: { title: string; items: Product[] }) {
  return (
    <section className="py-10 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <h3 className="text-lg sm:text-2xl font-black text-zinc-900 mb-5">{title}</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {items.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function Home() {
  const { data: rawProducts } = await supabase.from('products').select('*');

  const allProducts: Product[] = (rawProducts || []).map((p: any) => ({
    name: p.name,
    price: p.price,
    oldPrice: p.old_price,
    discount: p.discount,
    rating: p.rating,
    reviews: p.reviews,
    image: p.image,
    lowStock: p.low_stock,
    category: p.category
  }));

  const novedades = allProducts.slice(0, 5);
  const destacados = allProducts.slice(5, 9);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Header />
      <Hero />
      <CategoryGrid />
      <SampleGallery />
      <ProductGrid title="Novedades" items={novedades} />
      <CtaBanner />
      <Collections />
      <Testimonials />
      <ProductGrid title="Productos destacados" items={destacados} />
      <Faq />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
