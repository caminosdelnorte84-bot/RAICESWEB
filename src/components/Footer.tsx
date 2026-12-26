"use client";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="text-xl font-black text-white">
            RAIZ<span className="text-orange-500">CREATIVA</span>
          </p>
          <p className="text-sm mt-4 leading-relaxed text-zinc-400">
            Es un espacio donde las ideas se convierten en prendas. Diseñamos y
            estampamos con impresión DTG, desde diseños originales hasta pedidos
            totalmente personalizados.
          </p>
          <div className="flex gap-3 mt-4 text-zinc-400 text-xs">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="TikTok">TikTok</a>
            <a href="#" aria-label="X">X</a>
          </div>
          <a href="#" className="block text-sm font-semibold mt-4 text-zinc-400 hover:text-orange-400">
            info@raizcreativa.com
          </a>
        </div>

        <div>
          <p className="text-xs font-bold tracking-widest text-zinc-500 mb-3">INFORMACIÓN</p>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-orange-400">Inicio</a></li>
            <li><a href="#" className="hover:text-orange-400">Productos</a></li>
            <li><a href="#personalizadas" className="hover:text-orange-400">Personalizadas</a></li>
            <li><a href="#" className="hover:text-orange-400">Talles</a></li>
            <li><a href="#" className="hover:text-orange-400">Política de cambio</a></li>
            <li><a href="#" className="hover:text-orange-400">Contacto</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold tracking-widest text-zinc-500 mb-3">CATEGORÍAS</p>
          <ul className="space-y-2 text-sm">
            <li><a href="#remeras" className="hover:text-orange-400">Remeras</a></li>
            <li><a href="#personalizadas" className="hover:text-orange-400">Personalizadas</a></li>
            <li><a href="#buzos" className="hover:text-orange-400">Buzos</a></li>
            <li><a href="#medias" className="hover:text-orange-400">Medias</a></li>
            <li><a href="#gorras" className="hover:text-orange-400">Gorras</a></li>
            <li><a href="#totebag" className="hover:text-orange-400">Tote Bag</a></li>
            <li><a href="#combos" className="hover:text-orange-400">Combos</a></li>
            <li><a href="#bermudas" className="hover:text-orange-400">Bermudas</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold tracking-widest text-zinc-500 mb-3">NEWSLETTER</p>
          <p className="text-sm text-zinc-400 mb-3">
            Recibí ofertas exclusivas y novedades directamente en tu email.
          </p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              name="newsletter-email"
              required
              placeholder="Tu email"
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500"
            />
            <button className="bg-orange-500 text-white text-xs font-bold px-5 py-2 rounded-full hover:bg-orange-400">
              Enviar
            </button>
          </form>

          <p className="text-xs font-bold tracking-widest text-zinc-500 mt-8 mb-3">PAGOS Y ENVÍOS</p>
          <div className="flex flex-wrap gap-2 text-[10px] text-zinc-500">
            <span className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1">VISA</span>
            <span className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1">Mastercard</span>
            <span className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1">Amex</span>
            <span className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1">Cabal</span>
            <span className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1">Naranja</span>
            <span className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1">Transferencia</span>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-900">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-zinc-500 text-center">
          Copyright RAIZ CREATIVA - 2026. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
