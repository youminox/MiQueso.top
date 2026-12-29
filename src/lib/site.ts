export const SITE_DOMAIN = "MiQueso.top";
export const SITE_NAME = "MiQueso.top";
export const SITE_URL = "https://miqueso.top";
export const SITE_TAGLINE = "Guía de Quesos Artesanales, Calculadora de Rendimiento y Comparativas";
export const LAUNCH_DATE_ISO = "2026-12-28";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  accent: string;
  description: string;
  seoIntro: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "kits-hacer-queso",
    name: "Kits de Elaboración de Queso Artesanal",
    shortName: "Kits para Queso",
    icon: "🧀",
    accent: "#c8101a",
    description:
      "Kits completos para empezar a elaborar queso fresco, mozzarella, ricotta, halloumi, feta o queso de cabra en casa con insumos verificados.",
    seoIntro:
      "Comparativas reales de kits de quesería disponibles en Amazon (Lékué Cheese Maker, Kefirko, Mad Millie, Big Cheese Making Kit, New England Cheesemaking, Standing Stone Farms y Urban Cheesecraft) junto a recetas paso a paso en tendencia en España y Latinoamérica.",
  },
  {
    id: "prensas-moldes-queso",
    name: "Prensas y Moldes de Quesería",
    shortName: "Prensas y Moldes",
    icon: "⚙️",
    accent: "#7a4a00",
    description:
      "Prensas de tornillo, resorte calibrado y palanca holandesa, moldes con pleita tipo Manchego, cestas Anelli Lodi y cilindros Inox 304.",
    seoIntro:
      "Guías técnicas y análisis de prensas (VEVOR, Royal Catering, New England Cheesemaking, KitchenCraft) y moldes perforados con seguidor para desuerar y compactar quesos frescos, semiduros y curados sin deformar la corteza.",
  },
  {
    id: "termometros-medidores-ph",
    name: "Medidores de pH y Termómetros Lácteos",
    shortName: "pH y Termómetros",
    icon: "🌡️",
    accent: "#0a2a9c",
    description:
      "pH-metros de lanza para cuajada y queso, termómetros de doble sonda con alarma para pasteurización y básculas de precisión 0,01 g.",
    seoIntro:
      "Control científico de acidez y temperatura en quesería artesanal: análisis profundo de Apera PH60S y PH60S-Z, Hanna HI98165 y HALO2, Testo 205 y 206-pH2, Milwaukee MW102-FOOD, ThermoPro TP17/TP03H, Inkbird IBT-4XS y Lavatools Javelin.",
  },
  {
    id: "cuajos-fermentos-cultivos",
    name: "Cuajos, Fermentos y Coagulantes",
    shortName: "Cuajos y Fermentos",
    icon: "🧫",
    accent: "#c8101a",
    description:
      "Cuajo líquido animal, microbiano y vegetal de flor de cardo, cultivos mesófilos, termófilos, Penicillium, cloruro de calcio y ácido cítrico.",
    seoIntro:
      "Todo sobre coagulación enzimática y acidificación láctica: dosis IMCU de Cuajo Nievi y Chr. Hansen CHY-MAX, selección de fermentos Danisco Choozit (MA 4001, TA 61, PC, PR), dosificación de cloruro de calcio y soluciones a problemas de cuajado.",
  },
  {
    id: "ollas-telas-utensilios-cuajada",
    name: "Ollas, Telas y Utensilios de Cuajada",
    shortName: "Ollas y Telas",
    icon: "🫕",
    accent: "#7a4a00",
    description:
      "Ollas de acero inoxidable 18/10 tricapa, pasteurizadoras eléctricas con termostato, telas de quesería Grado 90, liras y cubetas Gastronorm.",
    seoIntro:
      "Equipamiento de trabajo en cuba y mesa de desuerado: ollas Lacor y Pujadas, pasteurizadoras Weck WAT 24A, telas sin blanquear Regency Wraps Grade 90, liras corta-cuajada, cuchillos largos Victorinox y esterillas de drenaje.",
  },
  {
    id: "maduracion-cavas-conservacion",
    name: "Maduración, Cavas, Cera y Vacío",
    shortName: "Maduración y Cavas",
    icon: "🪵",
    accent: "#0a2a9c",
    description:
      "Controladores climáticos Inkbird para cava de quesos, higrómetros Bluetooth, vinotecas adaptadas, ceras alimentarias y envasadoras al vacío.",
    seoIntro:
      "Ingeniería de afinado (affinage) y conservación: montaje de cheese caves a 10–13 °C y 85–95% HR con Inkbird ITC-308, IHC-200 e ITC-608T, monitoreo Govee, ceras microcristalinas, papel dúplex para Brie/Camembert y vacío FoodSaver/Cecotec.",
  },
  {
    id: "corte-cuchillos-servicio-queso",
    name: "Corte, Liras, Cuchillos y Servicio Gourmet",
    shortName: "Corte y Servicio",
    icon: "🔪",
    accent: "#c8101a",
    description:
      "Cuchillos queseros de doble mango y hoja alveolada, liras de alambre, Girolle para Tête de Moine, ralladores Microplane y tablas de presentación.",
    seoIntro:
      "Herramientas de corte limpio sin desmoronar pastas duras ni pegar pastas blandas: colecciones Boska Holland (Monaco+, Girolle, Milano), cuchillos profesionales Arcos y Victorinox, sets WMF, Microplane y guillotinas de alambre.",
  },
  {
    id: "higiene-limpieza-emprendimiento-quesero",
    name: "Higiene Láctea y Emprendimiento Quesero",
    shortName: "Higiene y Negocio",
    icon: "📋",
    accent: "#7a4a00",
    description:
      "Desinfectantes alimentarios sin enjuague, limpiadores alcalinos para piedra de leche, densímetros, escandallos de costos y trazabilidad de lotes.",
    seoIntro:
      "Protocolos de sanidad, control de calidad de leche y gestión rentable de microqueserías artesanales: Star San, PBW, Chemipro OXI, lactodensímetros Quevenne, pesasales Baumé, refractómetros Brix, etiquetadoras térmicas y cálculo de márgenes.",
  },
];

export const CLUSTER_MAP = new Map<string, ClusterMeta>(CLUSTERS.map((c) => [c.id, c]));

export function getClusterMeta(clusterId: string): ClusterMeta {
  return CLUSTER_MAP.get(clusterId) || CLUSTERS[0];
}
