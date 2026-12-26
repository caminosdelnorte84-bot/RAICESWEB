export default function CtaBanner() {
  return (
    <section id="personalizadas" className="py-12 bg-zinc-950 text-white">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <p className="text-2xl sm:text-4xl font-black leading-tight">
          ¿No encontraste lo que buscabas?
          <br />
          <span className="text-orange-400">Lo hacemos.</span>
        </p>
        <p className="mt-4 text-zinc-300 text-sm sm:text-base max-w-lg mx-auto">
          Mandanos tu idea, foto o diseño y armamos tu prenda personalizada desde 1 unidad.
        </p>
        <a
          href="#"
          className="inline-block mt-6 bg-orange-500 text-white text-sm font-bold px-8 py-3 rounded-full hover:bg-orange-400 transition-colors"
        >
          Hacé tu diseño
        </a>
      </div>
    </section>
  );
}
