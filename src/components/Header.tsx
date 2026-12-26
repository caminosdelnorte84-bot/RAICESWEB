import Link from "next/link";

const announcements = [
  "🎁 ¿Primera vez por acá? Tenés 10% OFF con el cupón PRIMERACOMPRA",
  "💳 3 CUOTAS SIN INTERÉS • 📲 10% OFF TRANSFERENCIA •",
  "📦 ENVÍO GRATIS DESDE $80.000",
];

const nav = [
  { label: "REMERAS", href: "/categorias/remeras" },
  { label: "PERSONALIZACIONES", href: "/categorias/personalizaciones" },
  { label: "TAZAS", href: "/categorias/tazas" },
  { label: "ROMPECABEZAS", href: "/categorias/rompecabezas" },
  { label: "PLACAS DE ALUMINIO", href: "/categorias/placas-aluminio" },
  { label: "INDUMENTARIA CORPORATIVA", href: "/categorias/indumentaria-corporativa" },
];

export default function Header() {
  return (
    <>
      <div className="bg-zinc-900 text-white text-[11px] sm:text-xs py-2 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 flex gap-8 justify-center whitespace-nowrap">
          {announcements.map((a, i) => (
            <span key={i} className="opacity-90">{a}</span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center gap-6">
          <Link href="/" className="text-xl sm:text-2xl font-black tracking-tight text-zinc-900">
            RAIZ<span className="text-orange-500">CREATIVA</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 ml-4 text-[11px] font-semibold tracking-wider text-zinc-700 overflow-x-auto">
            {nav.map((n) => (
              <Link key={n.label} href={n.href} className="whitespace-nowrap hover:text-orange-500 transition-colors">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-4">
            <button aria-label="Buscar" className="text-zinc-600 hover:text-orange-500">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <Link href="#" className="hidden sm:block text-xs font-semibold text-zinc-600 hover:text-orange-500">
              Mi cuenta
            </Link>
            <button aria-label="Carrito" className="relative text-zinc-600 hover:text-orange-500">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 7h12l1.5 12.5a1 1 0 0 1-1 1.1H5.5a1 1 0 0 1-1-1.1L6 7Z" />
                <path d="M9 7V5a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="absolute -top-1.5 -right-2 bg-orange-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>

        <div className="bg-zinc-50 border-t border-zinc-100 px-4 py-1.5 text-center">
          <Link href="/categorias/personalizaciones" className="text-xs font-semibold text-orange-600 hover:underline">
            ✨ ¡Diseñala y mirá cómo queda en vivo! Tu próxima remera la creás vos. Hacé clic y hacé la tuya →
          </Link>
        </div>
      </header>
    </>
  );
}
