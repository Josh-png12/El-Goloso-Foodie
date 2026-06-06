export const SITE = {
  name: "El Goloso Foodie",
  handle: "@elgolosofoodie",
  tagline: "¡Que Meke!",
  location: "Riohacha, La Guajira",
  whatsapp: "https://wa.me/573002430338",
  instagram: "https://instagram.com/elgolosofoodie",
  facebook: "https://facebook.com/elgolosofoodie",
  tiktok: "https://tiktok.com/@elgolosofoodie",
  youtube: "https://youtube.com/@elgolosofoodie",
};

export const NAV_LINKS = [
  { label: "¿Quién soy?", href: "#sobre-mi" },
  { label: "Servicios", href: "#servicios" },
  { label: "Resultados", href: "#testimonios" },
  { label: "Marcas", href: "#marcas" },
];

export const HERO_STATS = [
  { value: 21200, display: "21.2K", label: "Seguidores" },
  { value: 248000, display: "248K", label: "Views / mes" },
  { value: 45600, display: "45.6K", label: "Cuentas alcanzadas" },
];

export const METRICS = [
  { value: "46.5%", label: "Audiencia en Riohacha" },
  { value: "73.5%", label: "Contenido en Reels" },
  { value: "+12.4%", label: "Crecimiento mensual" },
  { value: "723", label: "Publicaciones" },
];

export const ABOUT = {
  name: "Miguel Ospino",
  badge: "Food Blogger · Creador de Contenido",
  quote:
    "Soy una persona del común enamorado de la gastronomía de nuestra tierra. A través de las redes sociales trato de mostrar lo mejor en opciones y para todos los gustos...",
  categories: [
    "Gastronomía Local",
    "Mariscos",
    "Street Food",
    "Restaurantes",
    "Emprendedores",
  ],
  socials: [
    { platform: "Instagram", handle: "@elgolosofoodie", verified: true },
    { platform: "Facebook", handle: "El Goloso Foodie", verified: false },
    { platform: "TikTok", handle: "@elgolosofoodie", verified: false },
    { platform: "YouTube", handle: "@elgolosofoodie", verified: false },
  ],
};

export type ServiceTier = "standard" | "featured" | "special";

export interface Service {
  title: string;
  price: string;
  tier: ServiceTier;
  description: string;
  features: string[];
  cta: string;
}

export const SERVICES: Service[] = [
  {
    title: "Historias",
    price: "$300.000 COP",
    tier: "standard",
    description: "Presencia directa en Instagram Stories",
    features: [
      "3 Stories en Instagram",
      "Etiqueta directa al perfil",
      "Alcance a seguidores activos",
    ],
    cta: "Contratar",
  },
  {
    title: "Reel (Video)",
    price: "$600.000 COP",
    tier: "featured",
    description: "Contenido en video para máximo alcance",
    features: [
      "Reel en Instagram",
      "Video en TikTok",
      "Video en Facebook",
      "Distribución en 3 plataformas",
    ],
    cta: "Contratar",
  },
  {
    title: "Negocio Nuevo",
    price: "Tarifa Especial",
    tier: "special",
    description: "Para emprendedores que están comenzando",
    features: [
      "Para emprendedores que empiezan",
      "Miguel evalúa el producto",
      "Tarifa preferencial si le gusta",
    ],
    cta: "Consultar",
  },
];

export const PAYMENT_NOTE =
  "El pago deberá realizarse en su totalidad antes de la respectiva publicación del contenido.";

export const TESTIMONIALS = [
  {
    quote:
      "Goloso esto ayer fue una locura, gracias por tu apoyo siempre y la verdad que la gente se va contenta y llena.",
    result: "Local colapsado esa noche",
    author: "Cliente — Restaurante local",
  },
  {
    quote: "Colapsado. Llegaron muchas personas.",
    result: "Afluencia masiva de clientes",
    author: "Cliente — Local gastronómico",
  },
  {
    quote:
      "Movido movido gracias a Dios. Los pedidos salieron rapidísimo, muchos clientes escribían diciendo que súper rápido el servicio y que excelentes hamburguesas.",
    result: "Ventas aceleradas el mismo día",
    author: "Cliente — Hamburguesas",
  },
];

export const BRANDS = [
  "Asaderos Cali Broaster",
  "Terry's Fast Food",
  "Expo Guajira",
  "Cámara de Comercio de La Guajira",
  "Rio Fest",
  "Maxim",
  "Subway",
  "Storiies Lab",
  "Guillero Tomasado",
];
