export type Product = {
  name: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating?: number;
  reviews?: number;
  image: string;
  lowStock?: number;
  category: string;
};

const img = (file: string) =>
  `/images/${file}`;

export const novedades: Product[] = [
  {
    name: "Remera Feliz Navidad - Mi pobre angelito",
    price: 36500,
    rating: 5,
    reviews: 6,
    image: img("navidad.webp"),
    category: "remeras",
  },
  {
    name: "Remera Messi y Spiderman comic",
    price: 36500,
    rating: 5,
    reviews: 12,
    image: img("futsal.webp"),
    category: "remeras",
  },
  {
    name: "Tote Bag negra con cierre - Back To the Future",
    price: 15000,
    oldPrice: 20000,
    discount: 25,
    image: img("tote-retro.webp"),
    category: "totebag",
  },
  {
    name: "Remera Las Malvinas Son Argentinas",
    price: 36500,
    rating: 5,
    reviews: 1,
    image: img("malvinas.webp"),
    category: "remeras",
  },
  {
    name: "Remera 90's Rap Mascotas",
    price: 42500,
    rating: 5,
    reviews: 28,
    image: img("rap-mascotas.webp"),
    category: "remeras",
  },
];

export const destacados: Product[] = [
  {
    name: "Remera Star Wars - The Mandalorian - The Child Negro",
    price: 36500,
    rating: 5,
    reviews: 1,
    image: img("space-negro.webp"),
    category: "remeras",
  },
  {
    name: "Remera Superman vs Ali comic",
    price: 36500,
    image: img("superhero-comic.webp"),
    category: "remeras",
  },
  {
    name: "Tote Bag Mascota Estilo Acuarela personalizable",
    price: 21000,
    oldPrice: 28000,
    discount: 25,
    rating: 5,
    reviews: 2,
    image: img("tote-mascota.webp"),
    category: "totebag",
  },
  {
    name: "Gorra Coca Cola",
    price: 12000,
    lowStock: 5,
    image: img("gorra-roja.webp"),
    category: "gorras",
  },
];

export const indumentaria: Product[] = [
  {
    name: "Remera Corporativa - Logo Estampado",
    price: 15000,
    image: img("indumentaria-1.png"),
    category: "indumentaria-corporativa",
  },
  {
    name: "Chomba Corporativa - Bordada",
    price: 25000,
    image: img("indumentaria-2.png"),
    category: "indumentaria-corporativa",
  },
  {
    name: "Campera Softshell - Logo Bordado",
    price: 45000,
    image: img("indumentaria-3.png"),
    category: "indumentaria-corporativa",
  },
  {
    name: "Gorra Corporativa - Logo Bordado",
    price: 8000,
    image: img("indumentaria-4.png"),
    category: "indumentaria-corporativa",
  },
];

export const buzos: Product[] = [];

export const combos: Product[] = [];

export const bermudas: Product[] = [];

export const personalizadas: Product[] = [
  {
    name: "Remera Personalizada - Tu Foto o Diseño",
    price: 36500,
    oldPrice: 42500,
    discount: 14,
    rating: 5,
    reviews: 8,
    image: img("perso-remera.webp"),
    category: "personalizaciones",
  },
  {
    name: "Tote Bag Personalizada - Tu Foto en Acuarela",
    price: 21000,
    oldPrice: 28000,
    discount: 25,
    rating: 5,
    reviews: 2,
    image: img("perso-tote.webp"),
    category: "personalizaciones",
  },
  {
    name: "Gorra Personalizada - Logo o Texto Bordado",
    price: 18900,
    lowStock: 4,
    image: img("perso-gorra.webp"),
    category: "personalizaciones",
  },
];

export const tazas: Product[] = [
  {
    name: "Taza Personalizada - Estilo Acuarela",
    price: 9500,
    rating: 5,
    reviews: 0,
    image: img("taza-acuarela.jpg"),
    category: "tazas",
  },
  {
    name: "Taza Personalizada - Estilo Cartoon",
    price: 9500,
    rating: 5,
    reviews: 0,
    image: img("taza-cartoon.jpg"),
    category: "tazas",
  },
  {
    name: "Taza Personalizada - Foto Realista",
    price: 8500,
    rating: 5,
    reviews: 0,
    image: img("taza-foto.jpg"),
    category: "tazas",
  },
  {
    name: "Taza Personalizada - Diseño Minimalista",
    price: 7500,
    rating: 5,
    reviews: 0,
    image: img("taza-minimalista.jpg"),
    category: "tazas",
  },
];

/** Todos los productos de la tienda (novedades + destacados + buzos + combos + bermudas + personalizadas + tazas + indumentaria). */
export const allProducts: Product[] = [...novedades, ...destacados, ...buzos, ...combos, ...bermudas, ...personalizadas, ...tazas, ...indumentaria];

/** Productos de una categoría dada, por ejemplo byCategory("remeras"). */
export function byCategory(slug: string): Product[] {
  return allProducts.filter((p) => p.category === slug);
}

/** Título amigable de cada slug de categoría. */
export const categoryTitles: Record<string, string> = {
  remeras: "Remeras",
  personalizaciones: "Personalizaciones",
  tazas: "Tazas",
  rompecabezas: "Rompecabezas",
  "placas-aluminio": "Placas de Aluminio",
  "indumentaria-corporativa": "Indumentaria Corporativa",
};

export const categories = [
  { name: "REMERAS", slug: "remeras", image: "/images/cat-remeras.webp" },
  { name: "PERSONALIZACIONES", slug: "personalizaciones", image: "/images/cat-personalizada.webp" },
  { name: "TAZAS", slug: "tazas", image: "/images/cat-tazas.webp" },
  { name: "ROMPECABEZAS", slug: "rompecabezas", image: "/images/cat-rompecabezas.webp" },
  { name: "PLACAS DE ALUMINIO", slug: "placas-aluminio", image: "/images/cat-placas.webp" },
  { name: "INDUMENTARIA CORPORATIVA", slug: "indumentaria-corporativa", image: "/images/cat-corporativa.webp" },
];

export const heroSlides = [
  {
    image: "/images/hero-gol.webp",
    title: "¡DISEÑEMOS TU REMERA!",
    cta: "CREÁ TU DISEÑO",
  },
  {
    image: "/images/hero-mascota.webp",
    title: "REMERA CON TU MASCOTA",
    cta: "Ver más",
  },
];

export const collections = [
  { name: "Spider-Man", image: "/images/col-comic.webp" },
  { name: "Volver al futuro", image: "/images/col-retro.webp" },
  { name: "Star Wars", image: "/images/col-space.webp" },
  { name: "Humor", image: "/images/col-humor.webp" },
];

export const testimonials = [
  { name: "Cristian", text: "Son excelentes en calidad y en atención" },
  { name: "Mariana", text: "Me encantó! La calidad de la tela y de la estampa es muy buena, también el packaging. Los felicito 💖" },
  { name: "Azul", text: "Primero destacar la rapidez con la que la hicieron y me llegaron. Y segundo la calidad, tanto del diseño como del producto. La amé. Y en mi círculo amaron también." },
  { name: "Hernán", text: "Es buenísima la atención, la calidad del producto también es buenísima 10/10 todo la verdad, imposible de mejorar" },
  { name: "Matías", text: "Me encantó la calidad tanto de la estampa como de la remera. Fue un excelente regalo para mi esposa 🫶🏻" },
  { name: "Valeria", text: "Hermosa la remerita, muy buena calidad, muchas gracias por cumplir con tiempo y calidad" },
];

export const faqs = [
  { q: "¿Cuáles son los medios de pago?", a: "Aceptamos tarjetas de crédito y débito (Visa, Mastercard, Amex, Cabal, Naranja, Shopping), transferencia bancaria (con 10% de descuento) y billeteras virtuales." },
  { q: "¿Cuánto tarda en llegar mi pedido?", a: "El plazo de envío es de 3 a 10 días hábiles según tu zona. Envío gratis en compras desde $80.000." },
  { q: "¿Puedo cambiar o devolver un producto?", a: "Tenés 10 días corridos para hacer un cambio o devolución siguiendo nuestra política de cambios." },
  { q: "¿Cómo estampamos nuestras remeras?", a: "No usamos stickers: imprimimos directamente sobre la tela con tecnología DTG (Direct to Garment), por lo que la estampa no se cae ni se agrieta con los lavados." },
  { q: "¿De qué material son las remeras?", a: "Nuestras remeras son de algodón peinado 100%, tacto suave y caída perfecta." },
  { q: "¿Puedo hacer una remera con mi propio diseño?", a: "Sí. Mandanos tu idea, foto o diseño y lo armamos para vos desde 1 unidad. También podés personalizar online y ver en vivo cómo queda." },
];

export function formatPrice(n: number) {
  return `$${n.toLocaleString("es-AR")}`;
}
