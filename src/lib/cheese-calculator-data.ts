export interface MilkPreset {
  id: string;
  name: string;
  fatPct: number;
  proteinPct: number;
  defaultPriceEur: number;
  notes: string;
}

export interface CheeseVarietyPreset {
  id: string;
  name: string;
  family: "Fresco" | "Pasta Hilada" | "Corteza Florida" | "Semicurado" | "Curado / Duro" | "Azul";
  defaultMilkId: string;
  moistureFactor: number; // Multiplier over solid recovery (higher = more retained water -> higher fresh yield)
  defaultAgingDays: number;
  defaultShrinkagePct: number; // Weight loss during salting + aging
  targetPh: string;
  agingTempC: string;
  recommendedMoldKg: number;
  guideSlug: string;
  equipmentRecs: {
    name: string;
    role: string;
    queryES: string;
    queryUS: string;
  }[];
}

export interface CurrencyOption {
  code: string;
  symbol: string;
  label: string;
  defaultMilkPrice: number;
  defaultInputsPer10L: number;
}

export const CURRENCIES: CurrencyOption[] = [
  { code: "EUR", symbol: "€", label: "EUR (€ · España)", defaultMilkPrice: 1.05, defaultInputsPer10L: 1.2 },
  { code: "USD", symbol: "$", label: "USD ($ · USA / Latam)", defaultMilkPrice: 1.15, defaultInputsPer10L: 1.3 },
  { code: "MXN", symbol: "MX$", label: "MXN (México)", defaultMilkPrice: 22, defaultInputsPer10L: 24 },
  { code: "COP", symbol: "COP$", label: "COP (Colombia)", defaultMilkPrice: 4400, defaultInputsPer10L: 4800 },
  { code: "PEN", symbol: "S/", label: "PEN (Perú)", defaultMilkPrice: 4.2, defaultInputsPer10L: 4.5 },
  { code: "ARS", symbol: "AR$", label: "ARS (Argentina)", defaultMilkPrice: 1350, defaultInputsPer10L: 1500 },
];

export const MILK_PRESETS: MilkPreset[] = [
  {
    id: "vaca-estandar",
    name: "Leche de Vaca Estándar (Holstein)",
    fatPct: 3.6,
    proteinPct: 3.2,
    defaultPriceEur: 1.05,
    notes: "Base universal para fresco, mozzarella, gouda y cheddar. Rendimiento medio 10–14%.",
  },
  {
    id: "vaca-jersey",
    name: "Leche de Vaca Alta Grasa (Jersey / Pastoreo)",
    fatPct: 4.8,
    proteinPct: 3.8,
    defaultPriceEur: 1.35,
    notes: "Mayor contenido de caseína y grasa; eleva el rendimiento un 20–28% frente a Holstein.",
  },
  {
    id: "cabra",
    name: "Leche de Cabra Entera",
    fatPct: 4.1,
    proteinPct: 3.4,
    defaultPriceEur: 1.65,
    notes: "Glóbulos grasos finos, pasta blanca intensa. Ideal para rulo, crottin, feta y majorero.",
  },
  {
    id: "oveja",
    name: "Leche de Oveja Entera",
    fatPct: 6.8,
    proteinPct: 5.6,
    defaultPriceEur: 2.1,
    notes: "Campeona en rendimiento quesero (16–22%): solo 5–6 L de leche por kilo de curado.",
  },
  {
    id: "bufala",
    name: "Leche de Búfala",
    fatPct: 7.5,
    proteinPct: 4.3,
    defaultPriceEur: 2.4,
    notes: "Imbatible para mozzarella di bufala, burrata y quesos frescos cremosos (18–23%).",
  },
];

export const CHEESE_VARIETIES: CheeseVarietyPreset[] = [
  {
    id: "queso-fresco-blanco",
    name: "Queso Fresco / Queso Blanco Artesanal",
    family: "Fresco",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 2.65,
    defaultAgingDays: 1,
    defaultShrinkagePct: 4,
    targetPh: "6.2 – 6.4",
    agingTempC: "4 °C (consumo inmediato)",
    recommendedMoldKg: 0.5,
    guideSlug: "como-hacer-queso-fresco-casero-paso-a-paso",
    equipmentRecs: [
      {
        name: "Lékué Cheese Maker + Cestas de Desuerado",
        role: "Elaboración rápida y drenaje limpio",
        queryES: "Lekue Cheese Maker kit queso fresco",
        queryUS: "Lekue Cheese Maker kit",
      },
      {
        name: "ThermoPro TP03H Termómetro Digital Impermeable",
        role: "Control exacto de 32–36 °C al cuajar",
        queryES: "ThermoPro TP03H termometro cocina digital",
        queryUS: "ThermoPro TP03H digital instant read thermometer",
      },
    ],
  },
  {
    id: "queso-burgos",
    name: "Queso Tipo Burgos",
    family: "Fresco",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 2.85,
    defaultAgingDays: 1,
    defaultShrinkagePct: 3,
    targetPh: "6.4 – 6.5",
    agingTempC: "4 °C",
    recommendedMoldKg: 0.5,
    guideSlug: "como-hacer-queso-fresco-tipo-burgos-en-casa",
    equipmentRecs: [
      {
        name: "Moldes Cilíndricos Perforados para Queso Fresco 500 g",
        role: "Desuerado suave sin prensa",
        queryES: "moldes para queso fresco 500g perforados",
        queryUS: "ricotta fresh cheese molds 500g basket",
      },
      {
        name: "Cuajo Líquido Nievi + Cloruro de Calcio",
        role: "Cuajada firme con leche pasteurizada",
        queryES: "cuajo liquido Nievi para queso",
        queryUS: "liquid animal rennet calcium chloride cheesemaking",
      },
    ],
  },
  {
    id: "mozzarella-pasta-hilada",
    name: "Mozzarella Artesanal (Pasta Hilada)",
    family: "Pasta Hilada",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 2.15,
    defaultAgingDays: 1,
    defaultShrinkagePct: 5,
    targetPh: "5.15 – 5.30",
    agingTempC: "4 °C en suero salado",
    recommendedMoldKg: 0.25,
    guideSlug: "como-hacer-mozzarella-casera-30-minutos-vs-tradicional",
    equipmentRecs: [
      {
        name: "New England Cheesemaking 30-Min Mozzarella & Ricotta Kit",
        role: "Ácido cítrico, cuajo, termómetro y muselina",
        queryES: "kit hacer queso mozzarella ricotta casero",
        queryUS: "New England Cheesemaking mozzarella ricotta kit",
      },
      {
        name: "Guantes Térmicos de Nitrilo para Hilado a 75 °C",
        role: "Protección al estirar la cuajada caliente",
        queryES: "guantes nitrilo calor cocina queso mozzarella",
        queryUS: "heat resistant cheese making gloves mozzarella",
      },
    ],
  },
  {
    id: "queso-oaxaca-quesillo",
    name: "Queso Oaxaca / Quesillo Mexicano",
    family: "Pasta Hilada",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 2.05,
    defaultAgingDays: 1,
    defaultShrinkagePct: 6,
    targetPh: "5.15 – 5.25",
    agingTempC: "4 – 6 °C",
    recommendedMoldKg: 0.5,
    guideSlug: "como-hacer-queso-oaxaca-quesillo-artesanal-hilado",
    equipmentRecs: [
      {
        name: "Apera Instruments PH60S Medidor de pH de Lanza",
        role: "Clavar el punto exacto de hilado (pH 5.20)",
        queryES: "Apera Instruments PH60S medidor ph alimentos queso",
        queryUS: "Apera Instruments PH60S spear pH meter cheese",
      },
      {
        name: "Olla Acero Inoxidable 18/10 Lacor 15 Litros",
        role: "Calentamiento homogéneo sin quemar leche",
        queryES: "Lacor olla recta acero inoxidable 15 litros",
        queryUS: "stainless steel heavy bottom stock pot 16 quart",
      },
    ],
  },
  {
    id: "queso-panela-costeno",
    name: "Queso Panela / Queso Costeño",
    family: "Fresco",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 2.45,
    defaultAgingDays: 2,
    defaultShrinkagePct: 6,
    targetPh: "6.1 – 6.3",
    agingTempC: "4 – 6 °C",
    recommendedMoldKg: 1.0,
    guideSlug: "como-hacer-queso-panela-artesanal-en-canasta",
    equipmentRecs: [
      {
        name: "Cestas Microperforadas Anelli Lodi 1 kg",
        role: "Grabado clásico de canasta y drenaje rápido",
        queryES: "moldes canasta queso panela ricotta 1kg",
        queryUS: "Italian ricotta basket cheese mold 1kg",
      },
      {
        name: "Tela de Quesería Regency Wraps Grado 90",
        role: "Filtrado fino sin perder sólidos lácteos",
        queryES: "tela queseria grado 90 algodon sin blanquear",
        queryUS: "Regency Wraps Grade 90 unbleached cheesecloth",
      },
    ],
  },
  {
    id: "ricotta-requeson",
    name: "Ricotta / Requesón de Leche Entera",
    family: "Fresco",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 2.95,
    defaultAgingDays: 1,
    defaultShrinkagePct: 3,
    targetPh: "5.8 – 6.0",
    agingTempC: "4 °C",
    recommendedMoldKg: 0.5,
    guideSlug: "como-hacer-ricotta-y-requeson-del-suero-lacteo",
    equipmentRecs: [
      {
        name: "Termómetro con Pinza para Olla de Leche ThermoPro TP17",
        role: "Alarma exacta a 88–92 °C para precipitar albúmina",
        queryES: "ThermoPro TP17 termometro doble sonda cocina",
        queryUS: "ThermoPro TP17 dual probe thermometer",
      },
      {
        name: "Bolsas de Algodón Orgánico para Filtrar Ricotta",
        role: "Retención ultrafina de copos delicados",
        queryES: "bolsa algodon filtrar queso crema ricotta",
        queryUS: "organic cotton nut milk cheese straining bag",
      },
    ],
  },
  {
    id: "queso-crema-labneh",
    name: "Queso Crema Untable / Labneh",
    family: "Fresco",
    defaultMilkId: "vaca-jersey",
    moistureFactor: 2.75,
    defaultAgingDays: 2,
    defaultShrinkagePct: 5,
    targetPh: "4.5 – 4.7",
    agingTempC: "4 °C",
    recommendedMoldKg: 0.5,
    guideSlug: "como-hacer-queso-crema-untable-y-labneh-casero",
    equipmentRecs: [
      {
        name: "Kefirko Cheese Maker (Con Resorte de Prensado)",
        role: "Drenaje higiénico en nevera para untables",
        queryES: "Kefirko Cheese Maker queso crema kefir",
        queryUS: "Kefirko Cheese Maker glass jar strainer",
      },
      {
        name: "Cultivo Mesófilo Danisco Choozit MA 4001",
        role: "Acidez mantecosa limpia sin aditivos",
        queryES: "cultivo mesofilo queso artesanal fermento lactico",
        queryUS: "Danisco Choozit MA 4001 mesophilic cheese culture",
      },
    ],
  },
  {
    id: "halloumi-paneer",
    name: "Halloumi / Paneer para Plancha",
    family: "Fresco",
    defaultMilkId: "cabra",
    moistureFactor: 2.1,
    defaultAgingDays: 2,
    defaultShrinkagePct: 7,
    targetPh: "6.0 – 6.2",
    agingTempC: "4 °C",
    recommendedMoldKg: 0.5,
    guideSlug: "como-hacer-queso-halloumi-y-paneer-que-no-se-derrite",
    equipmentRecs: [
      {
        name: "Big Cheese Making Kit Halloumi & Feta",
        role: "Cuajo microbiano, moldes y termómetro incluidos",
        queryES: "Big Cheese Making Kit queso casero",
        queryUS: "Big Cheese Making Kit Halloumi",
      },
      {
        name: "Molde Cuadrado Inox 304 con Prensa para Paneer",
        role: "Bloques firmes que doran sin deshacerse",
        queryES: "molde acero inoxidable prensa paneer queso",
        queryUS: "stainless steel paneer cheese press mold",
      },
    ],
  },
  {
    id: "feta-salmuera",
    name: "Queso Feta en Salmuera",
    family: "Semicurado",
    defaultMilkId: "oveja",
    moistureFactor: 2.25,
    defaultAgingDays: 30,
    defaultShrinkagePct: 8,
    targetPh: "4.6 – 4.8",
    agingTempC: "8 – 10 °C en salmuera 8%",
    recommendedMoldKg: 1.0,
    guideSlug: "como-hacer-queso-feta-griego-en-salmuera-en-casa",
    equipmentRecs: [
      {
        name: "Moldes Cuadrados para Feta con Drenaje Lateral",
        role: "Bloques uniformes listos para salmuera",
        queryES: "molde cuadrado queso feta polipropileno",
        queryUS: "square feta cheese mold basket",
      },
      {
        name: "Pesasales Areómetro Baumé 0–30°",
        role: "Ajuste exacto de salmuera al 8% sin ablandar la pasta",
        queryES: "pesasales areometro baume salmuera queso",
        queryUS: "Baume brine hydrometer salinometer cheese",
      },
    ],
  },
  {
    id: "cabra-rulo-crottin",
    name: "Queso de Cabra (Rulo / Crottin / Cenizado)",
    family: "Corteza Florida",
    defaultMilkId: "cabra",
    moistureFactor: 2.35,
    defaultAgingDays: 18,
    defaultShrinkagePct: 18,
    targetPh: "4.5 – 4.7",
    agingTempC: "10 – 12 °C · 85% HR",
    recommendedMoldKg: 0.25,
    guideSlug: "como-hacer-queso-de-cabra-rulo-y-crottin-artesanal",
    equipmentRecs: [
      {
        name: "Set Moldes Piramidales y Cilíndricos para Queso de Cabra",
        role: "Forma tradicional Crottin y Valençay",
        queryES: "moldes queso de cabra piramidal crottin",
        queryUS: "goat cheese crottin pyramid molds set",
      },
      {
        name: "Papel Dúplex Transpirable para Madurar Corteza Florida",
        role: "Permite respirar al moho blanco sin resecar",
        queryES: "papel queseria maduracion camembert brie queso cabra",
        queryUS: "two ply cheese aging paper brie camembert",
      },
    ],
  },
  {
    id: "camembert-brie",
    name: "Camembert / Brie (Corteza Florida)",
    family: "Corteza Florida",
    defaultMilkId: "vaca-jersey",
    moistureFactor: 2.18,
    defaultAgingDays: 35,
    defaultShrinkagePct: 16,
    targetPh: "4.7 – 4.9 (al desmoldar)",
    agingTempC: "10 – 12 °C · 90–95% HR",
    recommendedMoldKg: 0.5,
    guideSlug: "como-hacer-queso-camembert-y-brie-corteza-blanca",
    equipmentRecs: [
      {
        name: "Cultivo Penicillium candidum + Geotrichum",
        role: "Corteza aterciopelada blanca sin amargor",
        queryES: "Penicillium candidum cultivo queso camembert",
        queryUS: "Penicillium candidum cheese culture camembert",
      },
      {
        name: "Inkbird ITC-608T Controlador Temperatura y Humedad",
        role: "Mantener 11 °C y 92% HR estables en la cava",
        queryES: "Inkbird ITC-608T controlador temperatura humedad",
        queryUS: "Inkbird ITC-608T temperature humidity controller",
      },
    ],
  },
  {
    id: "gouda-artesanal",
    name: "Gouda Artesanal (Cuajada Lavada)",
    family: "Semicurado",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 1.92,
    defaultAgingDays: 60,
    defaultShrinkagePct: 14,
    targetPh: "5.25 – 5.35",
    agingTempC: "12 – 13 °C · 85% HR",
    recommendedMoldKg: 1.0,
    guideSlug: "como-hacer-queso-gouda-artesanal-cuajada-lavada",
    equipmentRecs: [
      {
        name: "Prensa para Queso con Muelles Calibrados",
        role: "Prensado suave progresivo para pasta elástica",
        queryES: "prensa para queso artesanal madera acero",
        queryUS: "hard cheese press spring loaded cheesemaking",
      },
      {
        name: "Cera Alimentaria Roja Microcristalina para Queso",
        role: "Sellado flexible tradicional para evitar pérdida excesiva",
        queryES: "cera alimentaria roja recubrir queso artesanal",
        queryUS: "red cheese wax food grade coating",
      },
    ],
  },
  {
    id: "manchego-semicurado",
    name: "Queso Estilo Manchego Semicurado (Oveja)",
    family: "Semicurado",
    defaultMilkId: "oveja",
    moistureFactor: 1.88,
    defaultAgingDays: 75,
    defaultShrinkagePct: 16,
    targetPh: "5.15 – 5.30",
    agingTempC: "11 – 13 °C · 82–85% HR",
    recommendedMoldKg: 2.0,
    guideSlug: "como-hacer-queso-estilo-manchego-artesanal-de-oveja",
    equipmentRecs: [
      {
        name: "Molde Queso Manchego 2 kg con Pleita y Tapa",
        role: "Grabado tradicional en espiga y flor en caras",
        queryES: "molde queso manchego 2kg pleita con tapa",
        queryUS: "Manchego cheese mold 2kg basket weave follower",
      },
      {
        name: "VEVOR Prensa Manual de Acero Inoxidable para Queso",
        role: "Presión sostenida para cerrar corteza uniforme",
        queryES: "VEVOR prensa queso acero inoxidable",
        queryUS: "VEVOR stainless steel cheese press",
      },
    ],
  },
  {
    id: "manchego-oveja-curado",
    name: "Queso Estilo Manchego Curado (6+ Meses)",
    family: "Curado / Duro",
    defaultMilkId: "oveja",
    moistureFactor: 1.76,
    defaultAgingDays: 180,
    defaultShrinkagePct: 24,
    targetPh: "5.10 – 5.20",
    agingTempC: "10 – 12 °C · 80–84% HR",
    recommendedMoldKg: 2.0,
    guideSlug: "como-hacer-queso-estilo-manchego-artesanal-de-oveja",
    equipmentRecs: [
      {
        name: "Inkbird ITC-308 WiFi + IHC-200 Kit Cava de Maduración",
        role: "Estabilidad térmica e higrométrica durante 6 meses",
        queryES: "Inkbird ITC-308 WiFi IHC-200 controlador",
        queryUS: "Inkbird ITC-308 WiFi IHC-200 combo",
      },
      {
        name: "Envasadora al Vacío FoodSaver FFS017X",
        role: "Maduración controlada en vacío o conservación de cuñas",
        queryES: "FoodSaver envasadora al vacio queso",
        queryUS: "FoodSaver vacuum sealer cheese aging",
      },
    ],
  },
  {
    id: "cheddar-tradicional",
    name: "Cheddar Tradicional Prensado",
    family: "Curado / Duro",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 1.78,
    defaultAgingDays: 120,
    defaultShrinkagePct: 18,
    targetPh: "5.25 – 5.35 (al salar)",
    agingTempC: "11 – 12 °C · 85% HR",
    recommendedMoldKg: 2.0,
    guideSlug: "como-hacer-queso-cheddar-artesanal-proceso-cheddaring",
    equipmentRecs: [
      {
        name: "Prensa Holandesa de Palanca en Madera (Alta Presión)",
        role: "Compactación firme de bloques salados en masa",
        queryES: "prensa holandesa palanca queso madera",
        queryUS: "Dutch style lever cheese press hardwood",
      },
      {
        name: "Testo 205 Medidor de pH y Temperatura de Penetración",
        role: "Medir caída exacta de pH durante el cheddaring",
        queryES: "Testo 205 medidor ph alimentos queso",
        queryUS: "Testo 205 food pH temperature meter",
      },
    ],
  },
  {
    id: "queso-azul-cabrales",
    name: "Queso Azul Artesanal (Estilo Cabrales / Roquefort)",
    family: "Azul",
    defaultMilkId: "vaca-jersey",
    moistureFactor: 2.02,
    defaultAgingDays: 90,
    defaultShrinkagePct: 17,
    targetPh: "4.8 – 5.0 (previo al pinchado)",
    agingTempC: "9 – 11 °C · 92–95% HR",
    recommendedMoldKg: 1.0,
    guideSlug: "como-hacer-queso-azul-artesanal-pinchado-y-cava",
    equipmentRecs: [
      {
        name: "Penicillium roqueforti Cultivo Queso Azul",
        role: "Desarrollo de vetas verde-azuladas aromáticas",
        queryES: "Penicillium roqueforti cultivo queso azul",
        queryUS: "Penicillium roqueforti blue cheese culture",
      },
      {
        name: "Higrómetro Bluetooth Govee H5075 para Cava",
        role: "Alertas al móvil si baja de 90% HR",
        queryES: "Govee H5075 termometro higrometro bluetooth",
        queryUS: "Govee H5075 bluetooth hygrometer thermometer",
      },
    ],
  },
  {
    id: "gruyere-pasta-cocida",
    name: "Gruyère / Pasta Cocida Alpina",
    family: "Curado / Duro",
    defaultMilkId: "vaca-jersey",
    moistureFactor: 1.72,
    defaultAgingDays: 150,
    defaultShrinkagePct: 20,
    targetPh: "5.20 – 5.30",
    agingTempC: "12 – 14 °C · 90% HR (corteza lavada)",
    recommendedMoldKg: 2.0,
    guideSlug: "como-hacer-queso-gruyere-y-emmental-pasta-cocida",
    equipmentRecs: [
      {
        name: "Inkbird IBT-4XS Termómetro Bluetooth con Gráfica",
        role: "Control de rampa térmica exacta hasta 54 °C",
        queryES: "Inkbird IBT-4XS termometro sonda bluetooth",
        queryUS: "Inkbird IBT-4XS bluetooth thermometer 4 probes",
      },
      {
        name: "Lira Corta Cuajada de Acero Inoxidable",
        role: "Corte homogéneo tamaño grano de arroz",
        queryES: "lira corta cuajada acero inoxidable queso",
        queryUS: "stainless steel cheese curd harp cutter",
      },
    ],
  },
  {
    id: "parmesano-grana",
    name: "Parmesano / Pasta Dura Larga Curación",
    family: "Curado / Duro",
    defaultMilkId: "vaca-estandar",
    moistureFactor: 1.56,
    defaultAgingDays: 365,
    defaultShrinkagePct: 26,
    targetPh: "5.25 – 5.35",
    agingTempC: "12 – 14 °C · 80–85% HR",
    recommendedMoldKg: 2.0,
    guideSlug: "como-hacer-queso-parmesano-pasta-dura-artesanal",
    equipmentRecs: [
      {
        name: "Cultivo Termófilo Danisco Choozit TA 61 + Lipasa",
        role: "Acidificación resistente a 55 °C y perfil cristalino",
        queryES: "cultivo termofilo queso parmesano lipasa",
        queryUS: "Danisco Choozit TA 61 thermophilic culture lipase",
      },
      {
        name: "Cuchillo Quesero Doble Mango Arcos 26 cm",
        role: "Corte limpio y seguro en pastas extraduras",
        queryES: "Arcos cuchillo queso doble mango 26cm",
        queryUS: "double handle hard cheese knife stainless",
      },
    ],
  },
];

export interface CheeseCalculationResult {
  freshYieldPct: number;
  finalYieldPct: number;
  freshWeightKg: number;
  finalWeightKg: number;
  litersPerKgFinal: number;
  wheyLiters: number;
  wheelsCount: number;
  totalMilkCost: number;
  totalInputsCost: number;
  totalBatchCost: number;
  costPerKg: number;
  costPerWheel: number;
  retailPricePerKg: number;
  retailPricePerWheel: number;
  wholesalePricePerKg: number;
  netProfitDirect: number;
  netProfitWholesale: number;
}

/**
 * Adjusted Van Slyke predictive cheesemaking yield + aging shrinkage + costing model:
 * Recoverable solids ~= (0.93 * fat% + 0.78 * protein%) * 1.09
 * Fresh yield % = solids * variety.moistureFactor
 * Final net yield % = freshYieldPct * (1 - shrinkagePct / 100)
 */
export function calculateCheeseBatch(params: {
  liters: number;
  fatPct: number;
  proteinPct: number;
  moistureFactor: number;
  shrinkagePct: number;
  moldSizeKg: number;
  milkPricePerLiter: number;
  inputsCostBatch: number;
  energyPackagingCost: number;
  laborCostBatch: number;
  directMarginPct: number;
  wholesaleMarginPct: number;
}): CheeseCalculationResult {
  const liters = Math.max(1, params.liters);
  const recoverableSolidsPct = (0.93 * params.fatPct + 0.78 * params.proteinPct) * 1.09;
  const freshYieldPct = Math.min(30, Math.max(6, recoverableSolidsPct * params.moistureFactor));
  const freshWeightKg = (liters * freshYieldPct) / 100;
  const finalWeightKg = Math.max(0.05, freshWeightKg * (1 - params.shrinkagePct / 100));
  const finalYieldPct = (finalWeightKg / liters) * 100;
  const litersPerKgFinal = liters / finalWeightKg;
  const wheyLiters = Math.max(0, liters - freshWeightKg * 1.02);
  const wheelsCount = Math.max(1, Math.round((finalWeightKg / Math.max(0.15, params.moldSizeKg)) * 10) / 10);

  const totalMilkCost = liters * params.milkPricePerLiter;
  const totalInputsCost = params.inputsCostBatch + params.energyPackagingCost + params.laborCostBatch;
  const totalBatchCost = totalMilkCost + totalInputsCost;

  const costPerKg = totalBatchCost / finalWeightKg;
  const costPerWheel = costPerKg * params.moldSizeKg;

  const directDivisor = Math.max(0.15, 1 - params.directMarginPct / 100);
  const wholesaleDivisor = Math.max(0.15, 1 - params.wholesaleMarginPct / 100);

  const retailPricePerKg = costPerKg / directDivisor;
  const retailPricePerWheel = retailPricePerKg * params.moldSizeKg;
  const wholesalePricePerKg = costPerKg / wholesaleDivisor;

  const netProfitDirect = retailPricePerKg * finalWeightKg - totalBatchCost;
  const netProfitWholesale = wholesalePricePerKg * finalWeightKg - totalBatchCost;

  return {
    freshYieldPct,
    finalYieldPct,
    freshWeightKg,
    finalWeightKg,
    litersPerKgFinal,
    wheyLiters,
    wheelsCount,
    totalMilkCost,
    totalInputsCost,
    totalBatchCost,
    costPerKg,
    costPerWheel,
    retailPricePerKg,
    retailPricePerWheel,
    wholesalePricePerKg,
    netProfitDirect,
    netProfitWholesale,
  };
}
