import Image from "next/image";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/data";

function Stars({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1 text-xs text-zinc-500">
      <span className="text-amber-400">
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </span>
      <span>{rating}.0 ({reviews})</span>
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const cuota = product.price / 3;
  const transferPrice = Math.round((product.price * 0.9) / 10) * 10;

  return (
    <div className="group bg-white border border-zinc-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
      <a href="#" className="block relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.discount && (
          <span className="absolute top-2 left-2 bg-orange-500 text-white text-[11px] font-bold px-2 py-0.5 rounded">
            {product.discount}% OFF
          </span>
        )}
      </a>
      <div className="p-3">
        <a href="#" className="block text-sm font-semibold text-zinc-800 line-clamp-2 min-h-10 hover:text-orange-500">
          {product.name}
        </a>
        {product.rating && <Stars rating={product.rating} reviews={product.reviews ?? 0} />}

        <div className="mt-2">
          {product.oldPrice && (
            <span className="text-xs text-zinc-400 line-through mr-2">{formatPrice(product.oldPrice)}</span>
          )}
          <span className="text-lg font-black text-zinc-900">{formatPrice(product.price)}</span>
        </div>
        <p className="text-[11px] text-zinc-500 mt-0.5">
          3 x {formatPrice(Math.round(cuota))} sin interés
        </p>
        <p className="text-[11px] text-zinc-500">
          <span className="text-green-600 font-semibold">{formatPrice(transferPrice)}</span> con Transferencia
        </p>
        {product.lowStock && (
          <p className="text-[11px] text-red-500 font-semibold mt-1">¡Solo quedan {product.lowStock} en stock!</p>
        )}
        <button className="mt-3 w-full bg-zinc-900 text-white text-xs font-bold py-2.5 rounded-full hover:bg-orange-500 transition-colors">
          Comprar
        </button>
      </div>
    </div>
  );
}
