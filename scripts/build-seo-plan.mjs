#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for MiQueso.top (300 approved unique articles:
 * 150 transactional + 150 informational, 8 clusters, 20 Day-1 images,
 * 60 Day-1 indexed [20%] + 240 Vault [80%] releasing 2/day Round-Robin).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-28";

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function addDays(iso, days) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// 150 TRANSACTIONAL ITEMS: [cluster, subtype, slug, primaryKeyword, title, brandsModels, visualBriefOrNull]
// Breakdown: 16 top-ranking, 74 single-product, 29 product-type, 14 brand, 17 vs-comparison = 150
const RAW_TRANS = [
  // ===================== CLUSTER 1: kits-hacer-queso (19: 2 top, 10 single, 3 type, 2 brand, 2 vs) =====================
  ["kits-hacer-queso","top-ranking","mejores-kits-hacer-queso-en-casa","mejores kits para hacer queso en casa","Mejores Kits para Hacer Queso en Casa: Comparativa Real",["Mad Millie Artisan Cheese Kit","Big Cheese Making Kit Ultimate","Lékué Cheese Maker","New England Cheesemaking Mozzarella & Ricotta Kit","Standing Stone Farms Ultimate DIY Kit"],"Complete artisan home cheesemaking starter kit arranged neatly on a sunlit oak kitchen counter with perforated basket molds, stainless probe thermometer, unbleached muslin cloth, glass milk jar, and fresh white cheese wheel"],
  ["kits-hacer-queso","top-ranking","mejores-kits-queso-fresco-mozzarella","mejores kits queso fresco y mozzarella","Mejores Kits de Queso Fresco y Mozzarella en Amazon",["Lékué Cheese Maker","New England Cheesemaking 30-Min Mozzarella Kit","Mad Millie Italian Cheese Kit","Urban Cheesecraft Mozzarella Kit","Kefirko Cheese Maker"],"Fresh hand-stretched white mozzarella balls resting in a ceramic bowl alongside a silicone fresh cheese maker, stainless curd knife, glass bottle of milk, and fine cotton straining cloth on pale travertine marble"],
  ["kits-hacer-queso","single-product","lekue-cheese-maker-opiniones-analisis","lekue cheese maker opiniones","Lékué Cheese Maker: Análisis Real, Rendimiento y Opiniones",["Lékué Cheese Maker","Kefirko Cheese Maker","KitchenCraft Home Made Cheese Maker"],"Minimalist modern fresh cheese maker vessel with fitted straining basket holding bright white homemade queso fresco on a bright Mediterranean limestone kitchen island with glass carafe of fresh milk"],
  ["kits-hacer-queso","single-product","kefirko-cheese-maker-analisis-opiniones","kefirko cheese maker analisis","Kefirko Cheese Maker: Prueba Completa para Untables y Kéfir",["Kefirko Cheese Maker","Lékué Cheese Maker","Bolsas de Filtrado de Algodón Orgánico"],"Clear borosilicate glass fermentation jar equipped with fine mesh strainer basket and spring pressing disk producing thick creamy labneh and kefir cheese on a bright wooden breakfast counter"],
  ["kits-hacer-queso","single-product","big-cheese-making-kit-ultimate-analisis","big cheese making kit ultimate","Big Cheese Making Kit Ultimate: Análisis 10 Variedades",["Big Cheese Making Kit Ultimate","Mad Millie Artisan Cheese Kit","Sandy Leaf Farm Ultimate Cheese Kit"],null],
  ["kits-hacer-queso","single-product","mad-millie-artisan-cheese-kit-analisis","mad millie artisan cheese kit","Mad Millie Artisan Cheese Kit: Análisis y Rendimiento",["Mad Millie Artisan Cheese Kit","Big Cheese Making Kit Ultimate","New England Cheesemaking Hard Cheese Kit"],null],
  ["kits-hacer-queso","single-product","new-england-mozzarella-ricotta-kit-analisis","new england cheesemaking mozzarella kit","New England Cheesemaking Kit Mozzarella y Ricotta: Análisis",["New England Cheesemaking 30-Min Mozzarella & Ricotta Kit","Mad Millie Italian Cheese Kit","Standing Stone Farms Mozzarella Kit"],null],
  ["kits-hacer-queso","single-product","standing-stone-farms-ultimate-cheese-kit","standing stone farms cheese kit","Standing Stone Farms Ultimate DIY Cheese Kit: Análisis",["Standing Stone Farms Ultimate DIY Kit","Mad Millie Artisan Cheese Kit","Big Cheese Making Kit Ultimate"],null],
  ["kits-hacer-queso","single-product","urban-cheesecraft-deluxe-cheese-kit","urban cheesecraft deluxe cheese kit","Urban Cheesecraft Deluxe DIY Cheese Kit: Opiniones",["Urban Cheesecraft Deluxe DIY Kit","New England Cheesemaking Starter Kit","Mad Millie Fresh Cheese Kit"],null],
  ["kits-hacer-queso","single-product","mad-millie-italian-cheese-kit-opiniones","mad millie italian cheese kit","Mad Millie Italian Cheese Kit: Prueba de Mozzarella y Burrata",["Mad Millie Italian Cheese Kit","New England Cheesemaking Mozzarella Kit","Big Cheese Making Kit Italian"],null],
  ["kits-hacer-queso","single-product","sandy-leaf-farm-cheese-making-kit-analisis","sandy leaf farm cheese making kit","Sandy Leaf Farm Ultimate Cheese Making Kit: Análisis",["Sandy Leaf Farm Ultimate Cheese Kit","Big Cheese Making Kit Ultimate","KitchenCraft Home Made Cheese Kit"],null],
  ["kits-hacer-queso","single-product","kitchencraft-home-made-cheese-maker-analisis","kitchencraft home made cheese maker","KitchenCraft Home Made Cheese Maker: Análisis y Usos",["KitchenCraft Home Made Cheese Maker","Lékué Cheese Maker","Kefirko Cheese Maker"],null],
  ["kits-hacer-queso","product-type","kits-hacer-queso-vegano-sin-lactosa","kits para hacer queso vegano en casa","Mejores Kits para Hacer Queso Vegano en Casa en Amazon",["Mad Millie Vegan Cheese Kit","Urban Cheesecraft Vegan Cheese Kit","Big Cheese Making Kit Vegan"],null],
  ["kits-hacer-queso","product-type","kits-queso-cabra-feta-halloumi","kits queso de cabra feta halloumi","Mejores Kits para Hacer Queso de Cabra, Feta y Halloumi",["Big Cheese Making Kit Goat's Cheese","Mad Millie Goat's Feta & Chèvre Kit","New England Cheesemaking Chevre Kit"],null],
  ["kits-hacer-queso","product-type","kits-queso-artesanal-para-regalar","kits hacer queso artesanal para regalar","Mejores Kits de Quesería Artesanal para Regalar",["Big Cheese Making Kit Ultimate","Lékué Cheese Maker","Mad Millie Italian Cheese Kit","Sandy Leaf Farm Kit"],null],
  ["kits-hacer-queso","brand","kits-queso-mad-millie-comparativa","kits queso mad millie comparativa","Kits para Hacer Queso Mad Millie: Comparativa de Modelos",["Mad Millie Artisan Cheese Kit","Mad Millie Italian Cheese Kit","Mad Millie Fresh Cheese Kit","Mad Millie Vegan Cheese Kit"],null],
  ["kits-hacer-queso","brand","kits-insumos-new-england-cheesemaking","new england cheesemaking supply kits","New England Cheesemaking Supply: Kits e Insumos Clave",["New England Cheesemaking Mozzarella Kit","New England Cheesemaking Hard Cheese Kit","New England Cheesemaking Chevre Kit"],null],
  ["kits-hacer-queso","vs-comparison","lekue-cheese-maker-vs-kefirko-cheese-maker","lekue cheese maker vs kefirko","Lékué Cheese Maker vs Kefirko: Comparativa y Cuál Elegir",["Lékué Cheese Maker","Kefirko Cheese Maker"],null],
  ["kits-hacer-queso","vs-comparison","mad-millie-artisan-vs-big-cheese-making-kit","mad millie vs big cheese making kit","Mad Millie Artisan vs Big Cheese Making Kit: Duelo Real",["Mad Millie Artisan Cheese Kit","Big Cheese Making Kit Ultimate"],null],

  // ===================== CLUSTER 2: prensas-moldes-queso (19: 2 top, 9 single, 5 type, 1 brand, 2 vs) =====================
  ["prensas-moldes-queso","top-ranking","mejores-prensas-para-queso-artesanal","mejores prensas para queso artesanal","Mejores Prensas para Queso Artesanal: Comparativa Real",["VEVOR Prensa Manual Acero Inoxidable","New England Hardwood Cheese Press","Royal Catering Prensa Inox","Prensa Holandesa de Palanca en Madera","KitchenCraft Mini Cheese Press"],"Heavy-duty stainless steel and hardwood artisan cheese press actively pressing a cloth-lined cylindrical curd mold over a stainless drip tray inside a bright craft creamery workshop"],
  ["prensas-moldes-queso","top-ranking","mejores-moldes-para-hacer-queso","mejores moldes para hacer queso","Mejores Moldes para Hacer Queso en Amazon: Guía y Top",["Molde Manchego con Pleita 2 kg","Anelli Lodi Cesta Microperforada Caciotta","Molde Acero Inoxidable 304 con Émbolo","Molde Cuadrado Feta con Tapa","New England Hard Cheese Mold 2 lb"],"Organized collection of food-grade perforated cheese molds in stainless steel and white polypropylene including basket-weave Manchego drum, ricotta baskets, and square feta mold on a clean oak table"],
  ["prensas-moldes-queso","single-product","molde-queso-manchego-pleita-con-tapa","molde queso manchego pleita con tapa","Molde para Queso Manchego con Pleita y Tapa: Análisis",["Molde Queso Manchego 2 kg con Pleita","Molde Manchego 1 kg con Seguidor","Anelli Lodi Molde Canestrato"],"Artisan cylindrical cheese mold featuring crisp traditional basket-weave pleita interior embossing beside a freshly demolded golden semi-cured sheep cheese wheel displaying the herringbone rind pattern"],
  ["prensas-moldes-queso","single-product","prensa-queso-acero-inoxidable-vevor-analisis","prensa queso acero inoxidable vevor","Prensa para Queso VEVOR Acero Inoxidable: Análisis Real",["VEVOR Prensa Manual Acero Inoxidable","Royal Catering Prensa Queso Inox","Prensa Doble Columna con Muelles"],null],
  ["prensas-moldes-queso","single-product","prensa-madera-resorte-new-england-cheesemaking","prensa madera resorte new england cheesemaking","Prensa de Madera con Resortes New England: Análisis",["New England Cheesemaking Hardwood Cheese Press","Prensa Holandesa de Palanca en Madera","VEVOR Prensa Acero Inoxidable"],null],
  ["prensas-moldes-queso","single-product","moldes-italianos-anelli-lodi-caciotta-ricotta","moldes anelli lodi caciotta ricotta","Moldes Italianos Anelli Lodi para Caciotta y Ricotta",["Anelli Lodi Cesta Ricotta 500 g","Anelli Lodi Molde Caciotta 1,5 kg","Anelli Lodi Molde Canestrato"],null],
  ["prensas-moldes-queso","single-product","molde-acero-inoxidable-304-con-embolo-queso","molde acero inoxidable 304 con embolo queso","Molde Inox 304 con Émbolo y Prensa para Queso y Paneer",["Molde Inox 304 con Émbolo Prensador","VEVOR Prensa Inox","Molde Polipropileno con Seguidor 2 kg"],null],
  ["prensas-moldes-queso","single-product","prensa-queso-holandesa-palanca-madera","prensa queso holandesa palanca madera","Prensa Holandesa de Palanca para Queso Duro: Análisis",["Prensa Holandesa Palanca Madera","New England Hardwood Cheese Press","VEVOR Prensa Inox"],null],
  ["prensas-moldes-queso","single-product","set-moldes-queso-cabra-crottin-piramidal","moldes queso de cabra crottin piramidal","Set de Moldes Piramidales y Crottin para Queso de Cabra",["Moldes Piramidales Valençay","Moldes Cilíndricos Crottin 150 g","Anelli Lodi Mini Cestas"],null],
  ["prensas-moldes-queso","single-product","molde-prensa-compacto-kitchencraft-home-made","molde prensa kitchencraft home made","Molde Prensa Compacto KitchenCraft Home Made: Opiniones",["KitchenCraft Home Made Mini Cheese Press","Molde Inox 304 con Tornillo","Lékué Cheese Maker"],null],
  ["prensas-moldes-queso","single-product","molde-queso-duro-con-seguidor-2kg","molde queso duro con seguidor 2kg","Molde Cilíndrico de Polipropileno 2 kg con Seguidor",["New England Hard Cheese Mold 2 kg","Molde Queso Manchego 2 kg","Anelli Lodi Toma 2 kg"],null],
  ["prensas-moldes-queso","product-type","moldes-para-queso-fresco-y-requeson","moldes para queso fresco y requeson","Mejores Moldes y Cestas para Queso Fresco y Requesón",["Anelli Lodi Cestas Ricotta","Moldes Cilíndricos Requesón 500 g","Cestas Drenaje Queso Burgos"],null],
  ["prensas-moldes-queso","product-type","moldes-con-prensa-y-seguidor-queso-curado","moldes con seguidor queso curado","Mejores Moldes con Seguidor para Queso Semicurado y Curado",["Molde Manchego con Pleita 2 kg","New England Hard Cheese Mold with Follower","Molde Inox 304 con Disco Prensador"],null],
  ["prensas-moldes-queso","product-type","moldes-cuadrados-para-queso-feta-taleggio","moldes cuadrados queso feta taleggio","Mejores Moldes Cuadrados para Queso Feta y Taleggio",["Molde Cuadrado Feta 1 kg Polipropileno","Anelli Lodi Molde Taleggio","Molde Cuadrado Paneer Inox"],null],
  ["prensas-moldes-queso","product-type","prensas-para-queso-con-muelle-calibrado","prensas para queso con muelle calibrado","Mejores Prensas para Queso con Muelles Calibrados",["New England Hardwood Spring Press","Prensa Vertical Doble Muelle Inox","Prensa Acrílica con Resorte"],null],
  ["prensas-moldes-queso","product-type","moldes-microperforados-sin-tela-queseria","moldes microperforados sin tela queso","Moldes Microperforados Sin Tela: Ventajas y Mejores Sets",["Anelli Lodi Microperforados","Moldes Caciotta Microperforados","Moldes Toma Sin Gasa"],null],
  ["prensas-moldes-queso","brand","moldes-profesionales-anelli-lodi","moldes para queso anelli lodi","Moldes Profesionales Anelli Lodi: Catálogo y Modelos Clave",["Anelli Lodi Ricotta","Anelli Lodi Caciotta","Anelli Lodi Canestrato","Anelli Lodi Taleggio"],null],
  ["prensas-moldes-queso","vs-comparison","moldes-queso-acero-inoxidable-vs-polipropileno","moldes queso acero inoxidable vs plastico","Moldes de Queso de Acero Inoxidable vs Polipropileno",["Molde Acero Inoxidable 304 con Émbolo","Molde Polipropileno Alimentario Anelli Lodi"],null],
  ["prensas-moldes-queso","vs-comparison","prensa-queso-tornillo-vs-prensa-palanca-holandesa","prensa tornillo vs prensa palanca queso","Prensa de Tornillo vs Prensa Holandesa de Palanca",["VEVOR Prensa Manual de Tornillo","Prensa Holandesa de Palanca en Madera"],null],

  // ===================== CLUSTER 3: termometros-medidores-ph (23: 2 top, 12 single, 3 type, 3 brand, 3 vs) =====================
  ["termometros-medidores-ph","top-ranking","mejores-medidores-ph-para-queso-alimentos","mejores medidores de ph para queso","Mejores Medidores de pH para Queso y Alimentos Semisólidos",["Apera Instruments PH60S","Hanna Instruments HI98165","Testo 205","Milwaukee MW102-FOOD","Hanna HALO2 HI9810322"],"Precision digital spear-tip food pH meter inserted gently into a fresh pressed cheese curd block beside glass calibration vials and stainless tray inside a bright modern dairy quality control corner"],
  ["termometros-medidores-ph","top-ranking","mejores-termometros-para-leche-y-queseria","mejores termometros para leche y queso","Mejores Termómetros para Leche y Quesería Artesanal",["ThermoPro TP17 Doble Sonda","ThermoPro TP03H","Inkbird IBT-4XS Bluetooth","Lavatools Javelin PRO Duo","Taylor 5983N Pinza Leche"],"Stainless steel dairy pot filled with steaming fresh milk with a clip-on digital dual-probe kitchen thermometer monitoring pasteurization temperature beside a folded instant-read probe on a white counter"],
  ["termometros-medidores-ph","single-product","apera-instruments-ph60s-medidor-ph-queso","apera instruments ph60s queso","Apera Instruments PH60S: Análisis Completo para Quesería",["Apera Instruments PH60S","Apera PH60S-Z","Testo 205","Milwaukee MW102-FOOD"],"Close-up editorial photograph of a compact Swiss spear-tip pH tester resting next to a freshly cut wedge of artisan goat cheese, glass beaker, and stainless curd spatula on clean slate stone"],
  ["termometros-medidores-ph","single-product","apera-ph60s-z-bluetooth-zentest-analisis","apera ph60s z bluetooth queso","Apera PH60S-Z Bluetooth ZenTest: Análisis para Queseros",["Apera PH60S-Z","Apera Instruments PH60S","Hanna HALO2 HI9810322"],null],
  ["termometros-medidores-ph","single-product","hanna-hi98165-medidor-ph-queso-profesional","hanna hi98165 medidor ph queso","Hanna HI98165 Foodcare: Análisis del pH-Metro Profesional",["Hanna Instruments HI98165","Milwaukee MW102-FOOD","Testo 206-pH2"],null],
  ["termometros-medidores-ph","single-product","hanna-halo2-hi9810322-ph-inalambrico-queso","hanna halo2 hi9810322 queso","Hanna HALO2 HI9810322: Análisis del Probador Inalámbrico",["Hanna HALO2 HI9810322","Apera PH60S-Z","Testo 205"],null],
  ["termometros-medidores-ph","single-product","testo-205-medidor-ph-temperatura-alimentos","testo 205 medidor ph queso","Testo 205: Análisis del Medidor de pH y °C para Quesos",["Testo 205","Testo 206-pH2","Apera Instruments PH60S"],null],
  ["termometros-medidores-ph","single-product","testo-206-ph2-semisolidos-queseria","testo 206 ph2 queso","Testo 206-pH2 para Semisólidos y Cuajada: Análisis Real",["Testo 206-pH2","Testo 205","Hanna HI98165"],null],
  ["termometros-medidores-ph","single-product","milwaukee-mw102-food-medidor-ph-lacteos","milwaukee mw102 food medidor ph","Milwaukee MW102-FOOD PRO+: Análisis con Sonda MA920B/1",["Milwaukee MW102-FOOD","Hanna HI98165","Apera PH60S"],null],
  ["termometros-medidores-ph","single-product","thermopro-tp17-termometro-doble-sonda-leche","thermopro tp17 termometro leche","ThermoPro TP17 Doble Sonda: Análisis para Pasteurizar Leche",["ThermoPro TP17","Inkbird IBT-4XS","ThermoPro TP03H"],null],
  ["termometros-medidores-ph","single-product","thermopro-tp03h-termometro-digital-queseria","thermopro tp03h termometro digital","ThermoPro TP03H Impermeable IPX6: Análisis en Quesería",["ThermoPro TP03H","Lavatools Javelin PRO Duo","ThermoPro TP17"],null],
  ["termometros-medidores-ph","single-product","inkbird-ibt-4xs-termometro-bluetooth-cuajada","inkbird ibt 4xs termometro bluetooth","Inkbird IBT-4XS Bluetooth: Control de Curva de Cocción",["Inkbird IBT-4XS","ThermoPro TP17","ThermoPro TP20"],null],
  ["termometros-medidores-ph","single-product","lavatools-javelin-pro-duo-termometro-cocina","lavatools javelin pro duo analisis","Lavatools Javelin PRO Duo: Lectura Rápida para Lácteos",["Lavatools Javelin PRO Duo","ThermoPro TP03H","Thermapen ONE"],null],
  ["termometros-medidores-ph","single-product","bascula-precision-001g-fermentos-cuajo","bascula precision 0.01g fermentos queso","Báscula de Precisión 0,01 g Smart Weigh GEM20 para Fermentos",["Smart Weigh GEM20 0.01g","Tanita KD-321","Báscula Joyería 0,01 g Inox"],null],
  ["termometros-medidores-ph","product-type","termometros-con-pinza-para-olla-de-leche","termometros con pinza para olla leche","Mejores Termómetros con Pinza para Olla de Leche y Queso",["Taylor 5983N Dairy Thermometer","CDN DTC450","ThermoPro TP17 con Clip","KitchenCraft Termómetro Analógico Inox"],null],
  ["termometros-medidores-ph","product-type","soluciones-calibracion-limpieza-electrodos-ph","soluciones calibracion limpieza electrodos ph queso","Soluciones Buffer, KCl y Limpieza Proteica para pH-Metros",["Apera Kit Calibración pH 4.00/7.00 + KCl","Hanna HI70642 Limpiador Depósitos Queso","Milwaukee Solución Almacenamiento MA9015"],null],
  ["termometros-medidores-ph","product-type","tiras-reactivas-ph-para-queso-y-suero","tiras reactivas ph para queso suero","Mejores Tiras Reactivas de pH Rango Estrecho para Queso",["Hydrion pH 4.5-7.5 Narrow Range","Macherey-Nagel pH-Fix 4.5-10","Tiras pH 5.0-7.0 Suero Lácteo"],null],
  ["termometros-medidores-ph","brand","medidores-ph-apera-instruments-alimentos","apera instruments medidores ph alimentos","Apera Instruments para Alimentos: Guía de Modelos PH60S",["Apera PH60S","Apera PH60S-Z","Apera SX620","Apera Kit Calibración"],null],
  ["termometros-medidores-ph","brand","equipos-hanna-instruments-queseria","hanna instruments medidores ph queso","Hanna Instruments en Quesería: HI98165 vs HI99161 y HALO2",["Hanna HI98165","Hanna HI99161","Hanna HALO2 HI9810322","Hanna HI70642"],null],
  ["termometros-medidores-ph","brand","termometros-thermopro-para-lacteos","termometros thermopro cocina leche","Termómetros ThermoPro para Leche y Cuajada: Cuál Elegir",["ThermoPro TP03H","ThermoPro TP17","ThermoPro TP20","ThermoPro TP55"],null],
  ["termometros-medidores-ph","vs-comparison","apera-ph60s-vs-testo-205-queso","apera ph60s vs testo 205","Apera PH60S vs Testo 205: Qué Medidor de pH Comprar",["Apera Instruments PH60S","Testo 205"],null],
  ["termometros-medidores-ph","vs-comparison","hanna-hi98165-vs-milwaukee-mw102-food","hanna hi98165 vs milwaukee mw102 food","Hanna HI98165 vs Milwaukee MW102-FOOD: Comparativa Obrador",["Hanna Instruments HI98165","Milwaukee MW102-FOOD"],null],
  ["termometros-medidores-ph","vs-comparison","thermopro-tp17-vs-inkbird-ibt-4xs-queseria","thermopro tp17 vs inkbird ibt 4xs","ThermoPro TP17 vs Inkbird IBT-4XS para Control Térmico",["ThermoPro TP17","Inkbird IBT-4XS"],null],

  // ===================== CLUSTER 4: cuajos-fermentos-cultivos (18: 2 top, 8 single, 4 type, 2 brand, 2 vs) =====================
  ["cuajos-fermentos-cultivos","top-ranking","mejores-cuajos-para-hacer-queso","mejores cuajos para hacer queso","Mejores Cuajos para Hacer Queso en Amazon: Guía Real",["Cuajo Líquido Nievi","Chr. Hansen CHY-MAX M","Chr. Hansen Hannilase","Pastillas Cuajo Microbiano Fromase","Cuajo Vegetal Flor de Cardo"],"Amber glass dropper bottle of liquid rennet alongside small measuring spoons, glass pipette, white bowl of salt crystals, and fresh milk pitcher on a spotless sunlit stone creamery counter"],
  ["cuajos-fermentos-cultivos","top-ranking","mejores-fermentos-lacticos-cultivos-queseria","mejores fermentos lacticos para queso","Mejores Fermentos Lácticos y Cultivos para Queso Artesanal",["Danisco Choozit MA 4001","Danisco Choozit TA 61","Penicillium candidum Danisco","Penicillium roqueforti","Cloruro de Calcio Alimentario"],"Artisan cheesemaking dry culture stainless micro-spoons, precision digital gram scale, glass milk bowl, and blooming white Camembert plus blue-veined artisan cheese slices on pale wood"],
  ["cuajos-fermentos-cultivos","single-product","cuajo-liquido-nievi-analisis-dosis","cuajo liquido nievi para queso","Cuajo Líquido Nievi: Análisis, Fuerza y Dosis Exactas",["Cuajo Líquido Nievi","Chr. Hansen CHY-MAX","Cuajo Natural de Ternero 1:10000"],null],
  ["cuajos-fermentos-cultivos","single-product","cuajo-chr-hansen-chy-max-queseria","cuajo chr hansen chy max","Cuajo Chr. Hansen CHY-MAX: Análisis Técnico y Rendimiento",["Chr. Hansen CHY-MAX M","Chr. Hansen Hannilase","Cuajo Líquido Nievi"],null],
  ["cuajos-fermentos-cultivos","single-product","cultivo-mesofilo-danisco-choozit-ma4001","danisco choozit ma 4001 queso","Cultivo Mesófilo Danisco Choozit MA 4001: Usos y Dosis",["Danisco Choozit MA 4001","Danisco Choozit MA 11","Cultivo Mesófilo Flora Danica"],null],
  ["cuajos-fermentos-cultivos","single-product","cultivo-termofilo-danisco-choozit-ta61","danisco choozit ta 61 termofilo","Cultivo Termófilo Danisco Choozit TA 61: Pasta Cocida",["Danisco Choozit TA 61","Danisco Choozit STI-12","Danisco Choozit MA 4001"],null],
  ["cuajos-fermentos-cultivos","single-product","penicillium-candidum-danisco-camembert-brie","penicillium candidum queso camembert","Penicillium candidum y Geotrichum para Camembert y Brie",["Danisco Choozit PC Neige","Geotrichum candidum","Papel Dúplex Quesos Blancos"],null],
  ["cuajos-fermentos-cultivos","single-product","penicillium-roqueforti-cultivo-queso-azul","penicillium roqueforti cultivo queso azul","Penicillium roqueforti para Queso Azul: Cepas y Uso",["Danisco Choozit PR","Penicillium roqueforti Cepa PV","Agujas de Pinchado Inox"],null],
  ["cuajos-fermentos-cultivos","single-product","cloruro-de-calcio-alimentario-para-queso","cloruro de calcio para queso","Cloruro de Calcio Alimentario 33% para Queso: Análisis",["Cloruro de Calcio Líquido 33% Grado Lácteo","Cloruro de Calcio en Escamas Alimentario","Cuajo Líquido Nievi"],null],
  ["cuajos-fermentos-cultivos","single-product","acido-citrico-alimentario-mozzarella-ricotta","acido citrico alimentario mozzarella","Ácido Cítrico Alimentario para Mozzarella y Ricotta",["Ácido Cítrico Anhidro Alimentario 1 kg","New England Mozzarella Kit","Cloruro de Calcio 33%"],null],
  ["cuajos-fermentos-cultivos","product-type","cuajo-vegetal-flor-de-cardo-quesos","cuajo vegetal flor de cardo queso","Cuajo Vegetal de Flor de Cardo (Cynara): Mejores Opciones",["Cuajo Vegetal Flor de Cardo Seca","Extracto Líquido Cynara cardunculus","Cuajo Microbiano Hannilase"],null],
  ["cuajos-fermentos-cultivos","product-type","pastillas-cuajo-microbiano-vegetariano","pastillas cuajo microbiano queso","Mejores Pastillas de Cuajo Microbiano Vegetariano en Amazon",["Fromase Pastillas Cuajo Microbiano","Junket Rennet Tablets","Walcoren Pastillas Vegetales"],null],
  ["cuajos-fermentos-cultivos","product-type","lipasa-y-annatto-colorante-natural-queso","lipasa y annatto para queso artesanal","Lipasa Láctea y Annatto Natural: Cuándo Usarlos y Cuál Comprar",["Lipasa en Polvo de Cabrito/Ternero","Annatto Líquido Natural para Cheddar","Cultivo Mesófilo MA 4001"],null],
  ["cuajos-fermentos-cultivos","product-type","sal-no-yodada-para-queseria-y-salmuera","sal sin yodo para hacer queso","Mejor Sal Sin Yodo para Quesería y Baños de Salmuera",["Sal Marina Sin Yodo ni Antiaglomerantes","Sal Kosher Pura Grano Fino","Pesasales Areómetro Baumé"],null],
  ["cuajos-fermentos-cultivos","brand","cuajos-y-cultivos-chr-hansen","chr hansen cuajo y fermentos queso","Chr. Hansen en Quesería: CHY-MAX, Hannilase y Flora Danica",["Chr. Hansen CHY-MAX M","Chr. Hansen Hannilase","Chr. Hansen Flora Danica"],null],
  ["cuajos-fermentos-cultivos","brand","fermentos-danisco-choozit-queseria","fermentos danisco choozit queso","Fermentos Danisco Choozit: Guía Completa de Cepas",["Danisco Choozit MA 4001","Danisco Choozit TA 61","Danisco Choozit PC","Danisco Choozit PR"],null],
  ["cuajos-fermentos-cultivos","vs-comparison","cuajo-liquido-vs-cuajo-en-polvo-o-pastillas","cuajo liquido vs cuajo en polvo pastillas","Cuajo Líquido vs Cuajo en Polvo o Pastillas: Comparativa",["Cuajo Líquido Nievi / Chr. Hansen","Pastillas Cuajo Microbiano Fromase"],null],
  ["cuajos-fermentos-cultivos","vs-comparison","cuajo-animal-vs-cuajo-microbiano-vegetal","cuajo animal vs cuajo microbiano vegetal","Cuajo Animal vs Cuajo Microbiano y Vegetal: Diferencias",["Cuajo Natural de Ternero","Chr. Hansen Hannilase Microbiano","Flor de Cardo Cynara"],null],

  // ===================== CLUSTER 5: ollas-telas-utensilios-cuajada (17: 2 top, 8 single, 4 type, 1 brand, 2 vs) =====================
  ["ollas-telas-utensilios-cuajada","top-ranking","mejores-ollas-acero-inoxidable-para-hacer-queso","mejores ollas acero inoxidable hacer queso","Mejores Ollas de Acero Inoxidable para Hacer Queso",["Lacor Olla Recta Inox 18/10 15L","Pujadas Inox Pro Olla Alta","Weck WAT 24A Pasteurizadora Eléctrica","Royal Catering Marmita con Grifo","Cazo Baño María Lacor"],"Heavy-gauge brushed 18/10 stainless steel 15-liter cheesemaking stockpot filled with warm milk alongside a long curd knife, stainless skimmer, and digital probe on a bright culinary studio counter"],
  ["ollas-telas-utensilios-cuajada","top-ranking","mejores-telas-de-queseria-gasas-muselina","mejores telas de queseria gasas queso","Mejores Telas de Quesería, Gasas y Muselinas Grado 90",["Regency Wraps Grade 90 Unbleached","Olicity Muselina Grado 100 Reutilizable","Bolsas de Algodón Orgánico Labneh","Esterillas de Drenaje Polipropileno"],"Unbleached natural cotton Grade 90 cheesecloth draped neatly inside a perforated stainless colander draining fresh white milk curds over a ceramic basin in soft morning window light"],
  ["ollas-telas-utensilios-cuajada","single-product","olla-acero-inoxidable-lacor-15-litros-queseria","olla acero inoxidable lacor 15 litros","Olla Acero Inoxidable Lacor 18/10 (15 L): Análisis Quesero",["Lacor Olla Recta 18/10 15L","Pujadas Inox Pro 16L","De Buyer Milady"],null],
  ["ollas-telas-utensilios-cuajada","single-product","olla-electrica-termostato-weck-wat-24a-leche","weck wat 24a pasteurizar leche","Olla Eléctrica Weck WAT 24A con Termostato para Leche",["Weck WAT 24A 29L","Klarstein KonfiStar Digital","Royal Catering Hervidor Inox"],null],
  ["ollas-telas-utensilios-cuajada","single-product","tela-queseria-regency-wraps-grade-90","regency wraps grade 90 cheesecloth","Tela de Quesería Regency Wraps Grado 90: Análisis Real",["Regency Wraps Grade 90 Unbleached","Olicity Muselina Grado 100","Gasa Algodón Orgánico Reutilizable"],null],
  ["ollas-telas-utensilios-cuajada","single-product","lira-corta-cuajada-acero-inoxidable","lira corta cuajada acero inoxidable","Lira Corta Cuajada de Acero Inoxidable: Análisis y Uso",["Lira Corta Cuajada Inox con Hilos","Cuchillo Largo Cuajada Victorinox 30 cm","Espumadera Perforada Lacor"],null],
  ["ollas-telas-utensilios-cuajada","single-product","cuchillo-largo-cuajada-victorinox-hoja-lisa","cuchillo largo cuajada victorinox","Cuchillo Largo de Hoja Lisa Victorinox 30 cm para Cuajada",["Victorinox Hoja Lisa 30 cm","Arcos Cuchillo Pastelero/Cuajada 30 cm","Lira Corta Cuajada Inox"],null],
  ["ollas-telas-utensilios-cuajada","single-product","cubetas-gastronorm-perforadas-pujadas-desuerado","cubetas gastronorm perforadas queso","Cubetas Gastronorm Perforadas Pujadas para Desuerado",["Pujadas Gastronorm GN 1/1 Perforada","Lacor Cubeta GN 1/1 Lisa + Rejilla","Esterillas Drenaje Queso"],null],
  ["ollas-telas-utensilios-cuajada","single-product","esterillas-maduracion-drenaje-queso","esterillas maduracion drenaje queso","Esterillas de Drenaje y Maduración Grado Alimentario",["Esterillas Polipropileno 20x20 cm Queso","Rejilla Acero Inoxidable 304 Secado","Tablas Madera Cedro Afinado"],null],
  ["ollas-telas-utensilios-cuajada","single-product","bolsas-algodon-organico-filtrar-queso-crema","bolsas algodon filtrar queso crema labneh","Bolsas de Algodón Orgánico para Queso Crema y Labneh",["Bolsas Filtrado Algodón Orgánico Grado 90","Regency Wraps Grade 90","Kefirko Cheese Maker"],null],
  ["ollas-telas-utensilios-cuajada","product-type","ollas-bano-maria-para-queseria-casera","ollas bano maria para hacer queso","Mejores Ollas y Cazos Baño María para Quesería Casera",["Lacor Cazo Baño María Inox 18/10","Ibili Baño María Inducción","Olla Doble Fondo Lacor 15L"],null],
  ["ollas-telas-utensilios-cuajada","product-type","marmitas-acero-inoxidable-con-grifo-queso","marmitas acero inoxidable con grifo leche","Marmitas de Acero Inoxidable con Grifo para Micro-Obrador",["Royal Catering Marmita con Grifo 30L","Klarstein KonfiStar Digital con Grifo","Lacor Olla Profesional 24L"],null],
  ["ollas-telas-utensilios-cuajada","product-type","espumaderas-y-cazos-desueradores-acero","espumaderas cazos desueradores queso","Mejores Espumaderas y Cazos Perforados para Cuajada",["Lacor Espumadera Perforada Inox","Pujadas Cazo Desuerador","Arcos Espumadera Profesional"],null],
  ["ollas-telas-utensilios-cuajada","product-type","guantes-termicos-nitrilo-mozzarella-pasta-hilada","guantes termicos hacer mozzarella","Mejores Guantes Térmicos Alimentarios para Hilado a 75 °C",["Guantes Nitrilo Térmicos con Forro Algodón","Guantes Silicona Alimentaria Alta Temp","New England Mozzarella Kit"],null],
  ["ollas-telas-utensilios-cuajada","brand","utensilios-ollas-lacor-para-queseria","utensilios lacor queseria ollas","Equipamiento Lacor 18/10 para Quesería Artesanal",["Lacor Olla Recta 15L","Lacor Cazo Baño María","Lacor Espumadera Perforada","Lacor Cubeta Gastronorm"],null],
  ["ollas-telas-utensilios-cuajada","vs-comparison","tela-queseria-grado-90-vs-grado-50-muselina","tela queseria grado 90 vs grado 50","Tela de Quesería Grado 90 vs Grado 50: Cuál Elegir",["Regency Wraps Grade 90","Muselina Grado 50 Estándar"],null],
  ["ollas-telas-utensilios-cuajada","vs-comparison","lira-corta-cuajada-vs-cuchillo-largo-inoxidable","lira corta cuajada vs cuchillo largo","Lira Corta Cuajada vs Cuchillo Largo Inoxidable",["Lira Corta Cuajada Inox","Victorinox Cuchillo Hoja Lisa 30 cm"],null],

  // ===================== CLUSTER 6: maduracion-cavas-conservacion (20: 3 top, 10 single, 3 type, 2 brand, 2 vs) =====================
  ["maduracion-cavas-conservacion","top-ranking","mejores-controladores-temperatura-humedad-cava-quesos","mejores controladores temperatura humedad cava quesos","Mejores Controladores de Temperatura y Humedad para Cava",["Inkbird ITC-308 WiFi","Inkbird IHC-200","Inkbird ITC-608T","Govee H5075 Higrómetro Bluetooth","ThermoPro TP55"],"Cool stone cheese aging cave interior showing wooden spruce shelves holding maturing golden wheels with a digital dual-probe temperature and humidity controller mounted neatly on the side"],
  ["maduracion-cavas-conservacion","top-ranking","mejores-envasadoras-al-vacio-para-quesos","mejores envasadoras al vacio para quesos","Mejores Envasadoras al Vacío para Conservar y Madurar Queso",["FoodSaver FFS017X","Cecotec SealVac Steel","Bonsenkitchen VS3802","Laica VT3120","Bolsas Gofradas BPA-Free"],"Sleek brushed stainless-steel vacuum sealer sealing a freshly cut wedge of aged amber Manchego cheese in an embossed BPA-free bag on a dark granite culinary workspace"],
  ["maduracion-cavas-conservacion","top-ranking","mejores-ceras-alimentarias-para-recubrir-quesos","mejores ceras alimentarias para queso","Mejores Ceras Alimentarias para Recubrir Quesos Artesanos",["Cera Roja Microcristalina para Queso","Cera Amarilla Holandesa Gouda","Cera Negra Quesos Añejos","Brocha Cerda Natural para Cera"],"Glossy crimson red and golden yellow food-grade cheese wax blocks beside a freshly waxed artisan Gouda wheel and natural bristle wax brush on rustic oak wood"],
  ["maduracion-cavas-conservacion","single-product","inkbird-itc-308-wifi-termostato-cava-quesos","inkbird itc 308 wifi cava quesos","Inkbird ITC-308 WiFi: Termostato para Cava de Quesos",["Inkbird ITC-308 WiFi","Inkbird ITC-308 Estándar","Inkbird ITC-608T"],null],
  ["maduracion-cavas-conservacion","single-product","inkbird-ihc-200-controlador-humedad-maduracion","inkbird ihc 200 humedad cava quesos","Inkbird IHC-200: Controlador de Humedad 85–95% para Quesos",["Inkbird IHC-200","Inkbird IHC-200 WiFi","Inkbird ITC-608T"],null],
  ["maduracion-cavas-conservacion","single-product","inkbird-itc-608t-controlador-temperatura-humedad","inkbird itc 608t temperatura humedad","Inkbird ITC-608T Doble Sensor: Análisis para Cheese Cave",["Inkbird ITC-608T","Inkbird ITC-308 + IHC-200","Govee H5075"],null],
  ["maduracion-cavas-conservacion","single-product","higrometro-bluetooth-govee-h5075-cava-quesos","govee h5075 higrometro cava quesos","Higrómetro Bluetooth Govee H5075 para Cava de Maduración",["Govee H5075","Govee H5179 WiFi","ThermoPro TP55"],null],
  ["maduracion-cavas-conservacion","single-product","vinoteca-cecotec-bolero-grandsommelier-quesos","vinoteca cecotec madurar queso","Vinoteca Cecotec Bolero GrandSommelier como Cava de Quesos",["Cecotec Bolero GrandSommelier","Klarstein Vinovilla","Inkbird ITC-308"],null],
  ["maduracion-cavas-conservacion","single-product","envasadora-vacio-foodsaver-ffs017x-quesos","foodsaver ffs017x envasadora queso","FoodSaver FFS017X: Análisis para Madurar Queso al Vacío",["FoodSaver FFS017X","FoodSaver VS3180","Cecotec SealVac Steel"],null],
  ["maduracion-cavas-conservacion","single-product","envasadora-vacio-cecotec-sealvac-steel","cecotec sealvac steel queso","Cecotec SealVac Steel: Prueba de Sellado en Quesos Curados",["Cecotec SealVac Steel","FoodSaver FFS017X","Bonsenkitchen VS3802"],null],
  ["maduracion-cavas-conservacion","single-product","cera-roja-microcristalina-para-quesos","cera roja microcristalina queso","Cera Roja Microcristalina para Quesos: Aplicación y Análisis",["Cera Roja Microcristalina Alimentaria 1 kg","Cera Amarilla Quesería","Cazo Fundidor Baño María"],null],
  ["maduracion-cavas-conservacion","single-product","quesera-maduracion-tupperware-cheesmart","tupperware cheesmart quesera","Tupperware CheeSmart CondensControl: Análisis Real",["Tupperware CheeSmart","Caja Maduración con Rejilla","Papel Dúplex Transpirable"],null],
  ["maduracion-cavas-conservacion","single-product","papel-duplex-transpirable-madurar-camembert","papel duplex transpirable camembert brie","Papel Dúplex Transpirable para Envolver Camembert y Brie",["Papel Dúplex Dos Capas Queso Blanco","Cajas Maduración Polipropileno","Esterillas Drenaje"],null],
  ["maduracion-cavas-conservacion","product-type","neveras-vinotecas-para-madurar-queso-en-casa","neveras vinotecas para madurar queso","Mejores Vinotecas y Mini Neveras para Cava de Quesos",["Cecotec Bolero GrandSommelier","Klarstein Barolo/Vinovilla","Inkbird ITC-308 WiFi"],null],
  ["maduracion-cavas-conservacion","product-type","cajas-maduracion-con-rejilla-para-quesos","cajas maduracion con rejilla queso","Mejores Cajas de Maduración con Rejilla para Nevera",["Cajas Herméticas Alimentarias con Rejilla","Tupperware CheeSmart","Esterillas Drenaje Polipropileno"],null],
  ["maduracion-cavas-conservacion","product-type","bolsas-gofradas-al-vacio-para-madurar-queso","bolsas gofradas vacio madurar queso","Mejores Bolsas Gofradas Sin BPA para Madurar Queso",["Bolsas Gofradas FoodSaver","Rollos Gofrados Bonsenkitchen BPA-Free","Bolsas Vacío Alta Barrera 105 Micras"],null],
  ["maduracion-cavas-conservacion","brand","controladores-inkbird-para-queseria","controladores inkbird cava quesos","Controladores Inkbird para Quesería: ITC-308, IHC-200 y más",["Inkbird ITC-308 WiFi","Inkbird IHC-200","Inkbird ITC-608T","Inkbird IBT-4XS"],null],
  ["maduracion-cavas-conservacion","brand","envasadoras-foodsaver-conservacion-quesos","envasadoras foodsaver para queso","Envasadoras FoodSaver para Queserías y Hogar: Comparativa",["FoodSaver FFS017X","FoodSaver VS3180","FoodSaver Rollos Gofrados"],null],
  ["maduracion-cavas-conservacion","vs-comparison","inkbird-itc-308-mas-ihc-200-vs-inkbird-itc-608t","inkbird itc 308 ihc 200 vs itc 608t","Inkbird ITC-308 + IHC-200 vs ITC-608T para Cava de Quesos",["Inkbird ITC-308 + IHC-200","Inkbird ITC-608T"],null],
  ["maduracion-cavas-conservacion","vs-comparison","encerar-queso-con-cera-vs-madurar-al-vacio","encerar queso vs madurar al vacio","Encerar Queso con Cera vs Madurar al Vacío: Comparativa",["Cera Microcristalina Alimentaria","Envasadora al Vacío FoodSaver FFS017X"],null],

  // ===================== CLUSTER 7: corte-cuchillos-servicio-queso (18: 2 top, 9 single, 3 type, 2 brand, 2 vs) =====================
  ["corte-cuchillos-servicio-queso","top-ranking","mejores-cuchillos-para-queso-profesionales","mejores cuchillos para queso profesionales","Mejores Cuchillos para Queso Profesionales en Amazon",["Boska Holland Monaco+ Set","Arcos Doble Mango 26 cm","Arcos Riviera Hoja Perforada","Victorinox Hoja Alveolada","WMF Nuova Set Quesos"],"Set of artisan stainless steel cheese knives including a perforated soft-cheese blade, aged-cheese cleaver, and double-handle cutter arranged on a dark olive-wood board with aged Manchego and Brie"],
  ["corte-cuchillos-servicio-queso","top-ranking","mejores-cortadores-de-alambre-y-liras-para-queso","mejores cortadores de alambre liras queso","Mejores Cortadores de Alambre y Liras para Queso",["Boska Tabla Cortadora de Alambre Roble","Prodyne Tabla Guillotina Acero","WMF Profi Plus Lira Queso","Bellemain Cortador Ajustable","Boska Milano Rebanador"],"Artisan marble and oak wire cheese slicer cleanly slicing uniform golden semi-cured cheese slabs alongside a stainless hand-held wire lyre on a bright Mediterranean tasting table"],
  ["corte-cuchillos-servicio-queso","single-product","set-cuchillos-queso-boska-monaco-plus","boska monaco plus cuchillos queso","Set de Cuchillos Boska Monaco+: Análisis y Rendimiento",["Boska Holland Monaco+ Set","Boska Copenhagen","WMF Nuova Set Quesos"],null],
  ["corte-cuchillos-servicio-queso","single-product","girolle-boska-cortador-tete-de-moine","girolle boska tete de moine","Girolle Boska Original para Tête de Moine: Análisis Real",["Boska Girolle Roble + Campana","Girolle Mármol con Cuchilla Inox","Boska Milano Rebanador"],null],
  ["corte-cuchillos-servicio-queso","single-product","cuchillo-queso-doble-mango-arcos-26cm","arcos cuchillo queso doble mango 26cm","Cuchillo Quesero Doble Mango Arcos 26 cm: Análisis",["Arcos Universal Doble Mango 26 cm","Victorinox Doble Mango Profesional","Boska Doble Mango Curado"],null],
  ["cuchillos-placeholder-fix","single-product","cuchillo-queso-hoja-perforada-arcos-riviera","arcos riviera cuchillo queso hoja perforada","Cuchillo para Queso Arcos Riviera Hoja Perforada: Opiniones",["Arcos Riviera Hoja Perforada","Victorinox Hoja Alveolada","Boska Monaco+ Pasta Blanda"],null],
  ["corte-cuchillos-servicio-queso","single-product","tabla-cortador-alambre-acero-prodyne-bellemain","cortador queso alambre prodyne bellemain","Tabla Cortadora con Alambre Prodyne y Bellemain: Análisis",["Prodyne Thick Beechwood Wire Slicer","Bellemain Adjustable Wire Slicer","Boska Tabla Alambre"],null],
  ["corte-cuchillos-servicio-queso","single-product","rebanador-queso-holandes-boska-milano","boska milano rebanador queso holandes","Rebanador Holandés Boska Milano para Gouda y Edam",["Boska Milano Rebanador Holandés","Boska Monaco+ Rebanador","WMF Profi Plus Rebanador"],null],
  ["corte-cuchillos-servicio-queso","single-product","rallador-microplane-master-series-queso-duro","microplane master series rallador parmesano","Rallador Microplane Master Series para Parmesano Curado",["Microplane Master Series Nogal","Microplane Premium Classic","Zyliss Classic Rallador Rotativo"],null],
  ["corte-cuchillos-servicio-queso","single-product","rallador-rotativo-zyliss-classic-parmesano","zyliss classic rallador rotativo queso","Rallador Rotativo Zyliss Classic para Quesos Duros",["Zyliss Classic Rotary Cheese Grater","Microplane Master Series","WMF Rallador Tambor"],null],
  ["corte-cuchillos-servicio-queso","single-product","set-cuchillos-queso-wmf-nuova","wmf nuova set cuchillos queso","Set de Cuchillos para Queso WMF Nuova Cromargan: Análisis",["WMF Nuova Set Quesos","Boska Monaco+ Set","Arcos Juego Cuchillos Queso"],null],
  ["corte-cuchillos-servicio-queso","product-type","tablas-de-quesos-bambu-pizarra-acacia","mejores tablas de quesos bambu pizarra acacia","Mejores Tablas de Quesos de Bambú, Pizarra y Acacia",["Boska Tabla Roble Amigos","Tabla Pizarra Natural con Cuchillos","Tabla Acacia con Cajón Oculto"],null],
  ["corte-cuchillos-servicio-queso","product-type","campanas-de-cristal-y-queseras-conservacion","campanas de cristal queseras conservar queso","Mejores Campanas de Cristal y Queseras para Servir y Guardar",["Boska Campana de Vidrio y Roble","Tupperware CheeSmart","Quesera Cerámica con Tapa Bambú"],null],
  ["corte-cuchillos-servicio-queso","product-type","ralladores-profesionales-para-quesos-curados","mejores ralladores profesionales queso parmesano","Mejores Ralladores Profesionales para Parmesano y Curados",["Microplane Master Series","Microplane Premium Classic","Zyliss Classic Rotary","Boska Rallador Tabla"],null],
  ["corte-cuchillos-servicio-queso","brand","utensilios-para-queso-boska-holland","boska holland utensilios para queso","Boska Holland: Guía de Cuchillos, Girolle, Liras y Tablas",["Boska Monaco+","Boska Girolle","Boska Milano","Boska Tabla Roble"],null],
  ["corte-cuchillos-servicio-queso","brand","cuchillos-queseros-arcos-espana","cuchillos para queso arcos","Cuchillos Queseros Arcos: Doble Mango, Riviera y Universal",["Arcos Doble Mango 26 cm","Arcos Riviera Hoja Perforada","Arcos Serie Universal Queso"],null],
  ["corte-cuchillos-servicio-queso","vs-comparison","cortador-queso-alambre-vs-cuchillo-doble-mango","cortador alambre vs cuchillo doble mango queso","Cortador de Queso de Alambre vs Cuchillo Doble Mango",["Boska Tabla Cortadora de Alambre","Arcos Cuchillo Doble Mango 26 cm"],null],
  ["corte-cuchillos-servicio-queso","vs-comparison","boska-monaco-plus-vs-wmf-nuova-cuchillos-queso","boska monaco plus vs wmf nuova","Boska Monaco+ vs WMF Nuova: Comparativa de Cuchillos",["Boska Holland Monaco+ Set","WMF Nuova Set Quesos"],null],

  // ===================== CLUSTER 8: higiene-limpieza-emprendimiento-quesero (16: 1 top, 8 single, 4 type, 1 brand, 2 vs) =====================
  ["higiene-limpieza-emprendimiento-quesero","top-ranking","mejores-desinfectantes-limpiadores-grado-alimentario-queseria","mejores desinfectantes grado alimentario queseria","Mejores Desinfectantes y Limpiadores para Quesería Artesanal",["Star San Five Star Acid Sanitizer","PBW Five Star Alkaline Cleaner","Chemipro OXI Oxígeno Activo","Cepillos Alimentarios Vikan","Tiras Reactivas Sanitizante Hydrion"],"Spotless stainless steel micro-creamery sanitization station featuring food-grade acid sanitizer spray bottle, color-coded hygienic brushes, glass brine hydrometer cylinder, and clean cheese molds"],
  ["higiene-limpieza-emprendimiento-quesero","single-product","desinfectante-star-san-five-star-queseria","star san five star desinfectante queseria","Star San Five Star en Quesería: Dosis, pH y Uso Sin Aclarado",["Star San Five Star 473 ml / 946 ml","Chemipro OXI","PBW Five Star"],null],
  ["higiene-limpieza-emprendimiento-quesero","single-product","limpiador-alcalino-pbw-five-star-piedra-leche","pbw five star limpiar piedra de leche","Limpiador Alcalino PBW Five Star contra la Piedra de Leche",["PBW Five Star Powdered Brewery Wash","Star San Five Star","Cepillos Vikan"],null],
  ["higiene-limpieza-emprendimiento-quesero","single-product","oxigeno-activo-chemipro-oxi-utensilios-lacteos","chemipro oxi desinfectar moldes queso","Chemipro OXI Oxígeno Activo para Moldes y Telas de Queso",["Chemipro OXI 1 kg","Star San Five Star","PBW Five Star"],null],
  ["higiene-limpieza-emprendimiento-quesero","single-product","pesasales-areometro-baume-salmuera-queso","pesasales areometro baume salmuera queso","Pesasales Areómetro Baumé 0–30° para Salmuera de Quesería",["Areómetro Pesasales Baumé 0-30° con Probeta","Refractómetro Salinidad ATC","Sal No Yodada Quesería"],null],
  ["higiene-limpieza-emprendimiento-quesero","single-product","lactodensimetro-quevenne-densidad-leche","lactodensimetro quevenne densidad leche","Lactodensímetro Quevenne con Termómetro para Control de Leche",["Lactodensímetro Quevenne 15-40°","Refractómetro Brix 0-32% ATC","Probeta Vidrio 250 ml"],null],
  ["higiene-limpieza-emprendimiento-quesero","single-product","refractometro-brix-atc-solidos-lacteos","refractometro brix leche salmuera queso","Refractómetro Brix y Salinidad ATC para Leche y Salmuera",["Refractómetro Óptico Brix 0-32% ATC","Refractómetro Salinidad 0-28%","Pesasales Baumé"],null],
  ["higiene-limpieza-emprendimiento-quesero","single-product","etiquetadora-termica-phomemo-m110-lotes-queso","phomemo m110 etiquetadora lotes queso","Etiquetadora Térmica Phomemo M110 para Lotes de Queso",["Phomemo M110 Bluetooth","Munbyn ITPP941","Etiquetas Térmicas Resistentes a Humedad"],null],
  ["higiene-limpieza-emprendimiento-quesero","single-product","cepillos-grado-alimentario-vikan-corteza-queso","cepillos alimentarios vikan corteza queso","Cepillos Alimentarios Vikan para Corteza y Mesas de Obrador",["Vikan Cepillo Manual Cerdas Suaves","Vikan Cepillo Rasqueta Inox","Star San Five Star"],null],
  ["higiene-limpieza-emprendimiento-quesero","product-type","basculas-acero-inoxidable-porcionado-queseria","basculas acero inoxidable queseria comercial","Mejores Básculas de Acero Inoxidable para Porcionado y Venta",["Steinberg Systems Báscula Inox 15 kg","Baxtran Báscula Alimentaria","Smart Weigh 0,01 g Fermentos"],null],
  ["higiene-limpieza-emprendimiento-quesero","product-type","instrumentos-medir-concentracion-salmuera-queso","instrumentos medir concentracion salmuera queso","Instrumentos para Medir Salmuera de Queso: Guía de Compra",["Pesasales Areómetro Baumé","Refractómetro Salinidad 0-28%","Salinómetro Digital"],null],
  ["higiene-limpieza-emprendimiento-quesero","product-type","delantales-impermeables-ropa-obrador-lacteo","delantales impermeables obrador queseria","Delantales Impermeables TPU y Botas Blancas para Obrador",["Delantal TPU Impermeable Grado Alimentario","Gorros Desechables Cofia Obrador","Guantes Nitrilo Sin Polvo Azules"],null],
  ["higiene-limpieza-emprendimiento-quesero","product-type","kits-control-acidez-dornic-leche-queseria","kit acidez dornic leche queseria","Kits de Acidez Dornic (Acidímetro) para Leche de Quesería",["Acidímetro Dornic con Bureta 10 ml","Hidróxido de Sodio N/9 + Fenolftaleína","Apera PH60S"],null],
  ["higiene-limpieza-emprendimiento-quesero","brand","productos-five-star-star-san-pbw-lacteos","five star chemicals star san pbw queseria","Five Star Chemicals en Quesería: Star San vs PBW",["Star San Five Star","PBW Five Star","Saniclean Five Star"],null],
  ["higiene-limpieza-emprendimiento-quesero","vs-comparison","star-san-vs-chemipro-oxi-desinfeccion-queseria","star san vs chemipro oxi queseria","Star San vs Chemipro OXI para Desinfectar Utensilios",["Star San Five Star","Chemipro OXI"],null],
  ["higiene-limpieza-emprendimiento-quesero","vs-comparison","pesasales-baume-vs-refractometro-salinidad-salmuera","pesasales baume vs refractometro salmuera","Pesasales Baumé vs Refractómetro de Salinidad en Salmuera",["Areómetro Pesasales Baumé 0-30°","Refractómetro Salinidad 0-28% ATC"],null],
];

// Fix cluster typo on item index 121
for (const row of RAW_TRANS) {
  if (row[0] === "cuchillos-placeholder-fix") row[0] = "corte-cuchillos-servicio-queso";
}

// 150 INFORMATIONAL ITEMS (Google Trends ES + Latam + Dairy Science + Defects + Entrepreneurship):
// [cluster, slug, primaryKeyword, title, featuredAmazonModels]
const RAW_INFO = [
  // CLUSTER 1: kits-hacer-queso (18) — Trending fresh & quick cheeses
  ["kits-hacer-queso","como-hacer-queso-fresco-casero-paso-a-paso","como hacer queso fresco casero","Cómo Hacer Queso Fresco Casero Paso a Paso (Con y Sin Cuajo)",["Lékué Cheese Maker","Cuajo Líquido Nievi"]],
  ["kits-hacer-queso","como-hacer-queso-fresco-tipo-burgos-en-casa","como hacer queso tipo burgos","Cómo Hacer Queso Tipo Burgos en Casa con Textura Firme",["Moldes Queso Fresco 500 g","ThermoPro TP03H"]],
  ["kits-hacer-queso","como-hacer-mozzarella-casera-30-minutos-vs-tradicional","como hacer mozzarella casera","Cómo Hacer Mozzarella Casera: Método 30 Min vs Tradicional",["New England Cheesemaking Mozzarella Kit","Ácido Cítrico Alimentario"]],
  ["kits-hacer-queso","como-hacer-burrata-artesanal-rellena-de-stracciatella","como hacer burrata artesanal","Cómo Hacer Burrata Artesanal Rellena de Stracciatella en Casa",["Mad Millie Italian Cheese Kit","Guantes Térmicos Nitrilo"]],
  ["kits-hacer-queso","como-hacer-ricotta-y-requeson-del-suero-lacteo","como hacer ricotta y requeson","Cómo Hacer Ricotta y Requesón Aprovechando el Suero Lácteo",["Anelli Lodi Cesta Ricotta","ThermoPro TP17"]],
  ["kits-hacer-queso","como-hacer-queso-crema-untable-y-labneh-casero","como hacer queso crema untable labneh","Cómo Hacer Queso Crema Untable Tipo Philadelphia y Labneh",["Kefirko Cheese Maker","Bolsas Algodón Orgánico"]],
  ["kits-hacer-queso","como-hacer-queso-cottage-alto-en-proteina-casero","como hacer queso cottage alto en proteina","Cómo Hacer Queso Cottage Alto en Proteína en Casa",["ThermoPro TP03H","Regency Wraps Grade 90"]],
  ["kits-hacer-queso","como-hacer-queso-mascarpone-casero-con-nata","como hacer mascarpone casero","Cómo Hacer Queso Mascarpone Casero Cremoso con Nata",["ThermoPro TP17","Tela Quesería Grado 90"]],
  ["kits-hacer-queso","como-hacer-queso-halloumi-y-paneer-que-no-se-derrite","como hacer queso halloumi y paneer","Cómo Hacer Queso Halloumi y Paneer que No Se Derrite",["Big Cheese Making Kit Halloumi","Molde Inox 304 Paneer"]],
  ["kits-hacer-queso","como-hacer-queso-oaxaca-quesillo-artesanal-hilado","como hacer queso oaxaca quesillo","Cómo Hacer Queso Oaxaca o Quesillo Artesanal con Hilado Real",["Apera Instruments PH60S","Olla Lacor 15L"]],
  ["kits-hacer-queso","como-hacer-queso-panela-artesanal-en-canasta","como hacer queso panela artesanal","Cómo Hacer Queso Panela Artesanal en Canasta Paso a Paso",["Anelli Lodi Cesta 1 kg","Cuajo Líquido Nievi"]],
  ["kits-hacer-queso","como-hacer-queso-costeno-colombiano-salado","como hacer queso costeno colombiano","Cómo Hacer Queso Costeño Colombiano Firme y Salado",["Molde Cuadrado Polipropileno","Sal Sin Yodo Quesería"]],
  ["kits-hacer-queso","como-hacer-queso-llanero-venezolano-duro","como hacer queso llanero venezolano","Cómo Hacer Queso Llanero Venezolano Artesanal para Rallar",["VEVOR Prensa Acero Inoxidable","Molde Cilíndrico 2 kg"]],
  ["kits-hacer-queso","como-hacer-queso-de-mano-y-guayanes-hilado","como hacer queso de mano guayanes","Cómo Hacer Queso de Mano y Guayanés Cremoso en Casa",["ThermoPro TP17","Guantes Térmicos Alimentarios"]],
  ["kits-hacer-queso","como-hacer-queso-para-freir-dominicano-firme","como hacer queso para freir","Cómo Hacer Queso Para Freír que Dora Sin Deshacerse",["Prensa Compacta KitchenCraft","Cloruro de Calcio 33%"]],
  ["kits-hacer-queso","como-hacer-queso-doble-crema-acido-hilado","como hacer queso doble crema","Cómo Hacer Queso Doble Crema Artesanal con Leche Ácida",["Apera PH60S","Olla Inox 18/10 Lacor"]],
  ["kits-hacer-queso","como-hacer-queso-mato-catalan-y-cuajada-tradicional","como hacer mato catalan cuajada","Cómo Hacer Mató Catalán y Cuajada Tradicional en Casa",["Cuajo Líquido Nievi","Cestas Drenaje Queso Fresco"]],
  ["kits-hacer-queso","queso-casero-sin-cuajo-limon-vinagre-yogur-diferencias","queso casero sin cuajo limon vinagre","Queso Casero Sin Cuajo: Limón vs Vinagre vs Yogur",["Lékué Cheese Maker","Ácido Cítrico Alimentario"]],

  // CLUSTER 2: prensas-moldes-queso (20) — Pressed varieties & pressing science
  ["prensas-moldes-queso","como-hacer-queso-estilo-manchego-artesanal-de-oveja","como hacer queso manchego artesanal","Cómo Hacer Queso Estilo Manchego Artesanal de Oveja",["Molde Queso Manchego 2 kg Pleita","VEVOR Prensa Inox"]],
  ["prensas-moldes-queso","como-hacer-queso-gouda-artesanal-cuajada-lavada","como hacer queso gouda artesanal","Cómo Hacer Queso Gouda Artesanal con Cuajada Lavada",["Prensa Madera Muelles New England","Cera Roja Quesería"]],
  ["prensas-moldes-queso","como-hacer-queso-cheddar-artesanal-proceso-cheddaring","como hacer queso cheddar artesanal","Cómo Hacer Queso Cheddar Artesanal: Guía del Cheddaring",["Prensa Holandesa de Palanca","Testo 205"]],
  ["prensas-moldes-queso","como-hacer-queso-parmesano-pasta-dura-artesanal","como hacer queso parmesano artesanal","Cómo Hacer Queso Estilo Parmesano de Pasta Dura en Casa",["Danisco Choozit TA 61","Molde Polipropileno 2 kg"]],
  ["prensas-moldes-queso","como-hacer-queso-gruyere-y-emmental-pasta-cocida","como hacer queso gruyere emmental","Cómo Hacer Queso Gruyère y Emmental con Ojos Propiónicos",["Inkbird IBT-4XS","Prensa Holandesa Madera"]],
  ["prensas-moldes-queso","como-hacer-queso-idiazabal-ahumado-artesanal","como hacer queso idiazabal ahumado","Cómo Hacer Queso Estilo Idiazábal Ahumado en Madera de Haya",["Molde Cilíndrico 1 kg con Seguidor","VEVOR Prensa Inox"]],
  ["prensas-moldes-queso","como-hacer-queso-tetilla-gallego-cremoso","como hacer queso tetilla gallego","Cómo Hacer Queso Estilo Tetilla Gallego de Pasta Blanda",["Anelli Lodi Molde Caciotta","Cultivo Mesófilo MA 4001"]],
  ["prensas-moldes-queso","como-hacer-queso-mahon-menorca-en-fogasser","como hacer queso mahon menorca","Cómo Hacer Queso Estilo Mahón-Menorca Atado en Tela",["Regency Wraps Grade 90","Prensa Madera Resortes"]],
  ["prensas-moldes-queso","como-hacer-queso-chihuahua-menonita-para-fundir","como hacer queso chihuahua menonita","Cómo Hacer Queso Chihuahua Menonita Artesanal para Fundir",["Molde Cuadrado con Seguidor","VEVOR Prensa Inox"]],
  ["prensas-moldes-queso","como-hacer-queso-cotija-anejo-mexicano","como hacer queso cotija anejo","Cómo Hacer Queso Cotija Añejo de Pasta Seca y Desmoronable",["Prensa Holandesa de Palanca","Sal Sin Yodo Quesería"]],
  ["prensas-moldes-queso","como-hacer-queso-paria-y-andino-peruano","como hacer queso paria andino peruano","Cómo Hacer Queso Paria y Queso Andino Peruano Artesanal",["Molde Cilíndrico 1 kg","ThermoPro TP17"]],
  ["prensas-moldes-queso","como-hacer-queso-criollo-argentino-semiduro","como hacer queso criollo argentino","Cómo Hacer Queso Criollo Argentino Semiduro Paso a Paso",["Molde con Seguidor 2 kg","Cuajo Líquido Nievi"]],
  ["prensas-moldes-queso","como-hacer-queso-chanco-mantecoso-chileno","como hacer queso chanco mantecoso chileno","Cómo Hacer Queso Chanco Mantecoso Chileno Artesanal",["Prensa Madera Muelles","Cultivo Mesófilo MA 4001"]],
  ["prensas-moldes-queso","como-hacer-queso-minas-artesanal-y-frescal","como hacer queso minas artesanal","Cómo Hacer Queso Minas Artesanal y Frescal Brasileño",["Anelli Lodi Molde 1 kg","ThermoPro TP03H"]],
  ["prensas-moldes-queso","como-hacer-queso-turrialba-costarricense","como hacer queso turrialba","Cómo Hacer Queso Turrialba Fresco Semiprensado",["Molde Polipropileno con Tapa","Cloruro de Calcio 33%"]],
  ["prensas-moldes-queso","tabla-presiones-prensado-progresivo-por-tipo-queso","tabla presiones prensado queso","Tabla de Presiones y Pesos de Prensado por Tipo de Queso",["New England Hardwood Cheese Press","VEVOR Prensa Inox"]],
  ["prensas-moldes-queso","como-calcular-tamano-molde-segun-litros-leche","tamano molde queso segun litros leche","Cómo Elegir el Tamaño Exacto del Molde Según Litros de Leche",["Molde Queso Manchego 2 kg","Anelli Lodi Caciotta"]],
  ["prensas-moldes-queso","por-que-se-cierra-mal-corteza-al-prensar-queso","corteza no cierra al prensar queso","Por Qué No Cierra Bien la Corteza al Prensar un Queso",["Prensa Madera Muelles Calibrados","Regency Wraps Grade 90"]],
  ["prensas-moldes-queso","como-forrar-molde-con-tela-sin-dejar-pliegues","como forrar molde queso con tela","Cómo Forrar el Molde con Tela de Quesería Sin Pliegues",["Regency Wraps Grade 90","Anelli Lodi Moldes Microperforados"]],
  ["prensas-moldes-queso","como-hacer-prensa-queso-casera-vs-profesional","prensa queso casera vs profesional","Prensa para Queso Casera vs Profesional: Riesgos y Límites",["VEVOR Prensa Inox","New England Hardwood Press"]],

  // CLUSTER 3: termometros-medidores-ph (20) — pH curves, thermal science & calibration
  ["termometros-medidores-ph","tabla-curvas-ph-objetivo-por-tipo-de-queso","curvas ph objetivo tipos de queso","Tabla de Curvas de pH Objetivo por Cada Variedad de Queso",["Apera Instruments PH60S","Hanna HI98165"]],
  ["termometros-medidores-ph","como-calibrar-medidor-ph-alimentos-dos-tres-puntos","como calibrar medidor ph alimentos","Cómo Calibrar un Medidor de pH para Queso en 2 y 3 Puntos",["Apera Kit Calibración pH 4.00/7.00","Apera PH60S"]],
  ["termometros-medidores-ph","como-limpiar-electrodo-ph-grasa-proteinas-queso","como limpiar electrodo ph queso grasa","Cómo Limpiar y Guardar un Electrodo de pH Tras Medir Queso",["Hanna HI70642 Limpiador Proteínas","Solución KCl 3M"]],
  ["termometros-medidores-ph","por-que-no-sirve-medidor-ph-agua-para-queso","medidor ph agua sirve para queso","Por Qué un Medidor de pH de Agua Falla al Medir Queso",["Apera Instruments PH60S","Testo 205"]],
  ["termometros-medidores-ph","que-es-punto-hilado-ph-52-mozzarella-oaxaca","ph punto hilado mozzarella oaxaca","El Punto de Hilado (pH 5,15–5,30): Clave en Mozzarella y Oaxaca",["Apera PH60S-Z","Testo 205"]],
  ["termometros-medidores-ph","como-pasteurizar-leche-en-casa-pasteurizacion-lenta-vat","como pasteurizar leche en casa para queso","Cómo Pasteurizar Leche en Casa (VAT 63 °C / 30 min)",["ThermoPro TP17","Weck WAT 24A"]],
  ["termometros-medidores-ph","leche-cruda-vs-pasteurizada-vs-uht-para-hacer-queso","leche cruda vs pasteurizada vs uht queso","Leche Cruda vs Pasteurizada vs UHT: Por Qué la UHT No Cuaja",["Cloruro de Calcio 33%","ThermoPro TP03H"]],
  ["termometros-medidores-ph","temperaturas-exactas-cuajado-y-coccion-por-queso","temperaturas cuajado coccion queso","Temperaturas Exactas de Cuajado y Cocción Según el Queso",["Inkbird IBT-4XS","ThermoPro TP17"]],
  ["termometros-medidores-ph","enfriamiento-rapido-leche-tras-pasteurizar-bano-hielo","enfriamiento rapido leche pasteurizada","Por Qué Debes Enfriar la Leche Rápido Tras Pasteurizar",["ThermoPro TP17","Olla Acero Inoxidable Lacor 15L"]],
  ["termometros-medidores-ph","como-medir-acidez-dornic-leche-sin-phmetro","como medir acidez dornic leche","Cómo Medir Grados Dornic (°D) y Relacionarlos con el pH",["Acidímetro Dornic 10 ml","Apera PH60S"]],
  ["termometros-medidores-ph","cuando-parar-acidificacion-y-entrar-a-salmuera","cuando pasar queso a salmuera ph","Cuándo Detener la Acidificación y Pasar el Queso a Salmuera",["Testo 205","Pesasales Baumé"]],
  ["termometros-medidores-ph","como-calibrar-termometro-cocina-punto-hielo-ebullicion","como calibrar termometro cocina queso","Cómo Calibrar tu Termómetro de Quesería con Hielo y Agua",["ThermoPro TP03H","Lavatools Javelin PRO Duo"]],
  ["termometros-medidores-ph","exceso-acidez-pasta-yesosa-quebradiza-queso","queso acido pasta yesosa solucion","Exceso de Acidez y Pasta Yesosa en Quesos: Causas y Solución",["Apera PH60S","Cultivo Mesófilo MA 4001"]],
  ["termometros-medidores-ph","relacion-temperatura-humedad-y-actividad-bacteriana","temperatura actividad bacterias lacticas","Cómo Afecta la Temperatura a las Bacterias Mesófilas y Termófilas",["Inkbird IBT-4XS","Danisco Choozit TA 61"]],
  ["termometros-medidores-ph","como-evitar-choque-termico-al-cocinar-cuajada","choque termico coccion cuajada","Cómo Evitar el Choque Térmico y el Sellado del Grano al Cocer",["ThermoPro TP17","Lira Corta Cuajada"]],
  ["termometros-medidores-ph","control-ph-en-salmuera-evitar-corteza-babosa","ph salmuera queso corteza babosa","Control de pH y Calcio en la Salmuera para Evitar Corteza Babosa",["Apera PH60S","Cloruro de Calcio 33%"]],
  ["termometros-medidores-ph","diferencia-ph-suero-vs-ph-corazon-cuajada","ph suero vs ph cuajada queso","Diferencia Entre Medir el pH del Suero y el de la Cuajada",["Hanna HI98165","Apera PH60S"]],
  ["termometros-medidores-ph","como-pesar-microdosis-cultivos-fermentos-001g","como pesar cultivos fermentos lacticos","Cómo Pesar Microdosis de Fermentos Lácticos con Precisión",["Smart Weigh GEM20 0.01g","Danisco Choozit MA 4001"]],
  ["termometros-medidores-ph","prueba-estirado-agua-caliente-pasta-filata","prueba estirado cuajada agua caliente","La Prueba del Estirado en Agua Caliente para Pasta Hilada",["ThermoPro TP03H","Apera PH60S"]],
  ["termometros-medidores-ph","como-conservar-sonda-ph-vida-util-maxima","vida util electrodo ph mantenimiento","Cómo Alargar la Vida Útil de tu Electrodo de pH Hasta 3 Años",["Solución Almacenamiento KCl","Hanna HI70642"]],

  // CLUSTER 4: cuajos-fermentos-cultivos (22) — Coagulation, cultures & milk chemistry
  ["cuajos-fermentos-cultivos","metodo-floculacion-multiplicador-corte-cuajada","metodo floculacion corte cuajada","El Método de Floculación: Cómo Saber el Minuto Exacto de Corte",["Cuajo Chr. Hansen CHY-MAX","Lira Corta Cuajada Inox"]],
  ["cuajos-fermentos-cultivos","como-calcular-fuerza-cuajo-imcu-gotas-ml","calcular fuerza cuajo imcu dosis","Cómo Calcular la Fuerza del Cuajo (IMCU y 1:10.000) y Dosis",["Cuajo Líquido Nievi","Chr. Hansen CHY-MAX M"]],
  ["cuajos-fermentos-cultivos","por-que-la-leche-no-cuaja-causas-soluciones","por que la leche no cuaja queso","Por Qué la Leche No Cuaja o Forma Gel Débil: 9 Causas",["Cloruro de Calcio 33%","Cuajo Chr. Hansen CHY-MAX"]],
  ["cuajos-fermentos-cultivos","como-dosificar-cloruro-de-calcio-leche-pasteurizada","dosis cloruro de calcio queso","Cómo Dosificar el Cloruro de Calcio en Leche Pasteurizada",["Cloruro de Calcio Alimentario 33%","Cuajo Líquido Nievi"]],
  ["cuajos-fermentos-cultivos","diferencia-cultivos-mesofilos-vs-termofilos-queseria","cultivos mesofilos vs termofilos queso","Cultivos Mesófilos vs Termófilos: Guía de Cepas y Sabores",["Danisco Choozit MA 4001","Danisco Choozit TA 61"]],
  ["cuajos-fermentos-cultivos","como-hacer-torta-del-casar-cuajo-flor-de-cardo","queso cuajo vegetal flor de cardo","Elaboración de Quesos Cremosos con Cuajo de Flor de Cardo",["Cuajo Vegetal Flor de Cardo","Molde Cilíndrico 1 kg"]],
  ["cuajos-fermentos-cultivos","como-hacer-queso-camembert-y-brie-corteza-blanca","como hacer queso camembert brie","Cómo Hacer Queso Camembert y Brie con Corteza Florida",["Penicillium candidum Danisco","Papel Dúplex Transpirable"]],
  ["cuajos-fermentos-cultivos","como-hacer-queso-azul-artesanal-pinchado-y-cava","como hacer queso azul cabrales roquefort","Cómo Hacer Queso Azul Artesanal: Inoculación y Pinchado",["Penicillium roqueforti","Govee H5075"]],
  ["cuajos-fermentos-cultivos","como-hacer-queso-de-cabra-rulo-y-crottin-artesanal","como hacer queso de cabra rulo crottin","Cómo Hacer Queso de Cabra Rulo, Crottin y Cenizado",["Moldes Queso de Cabra Piramidal","Cultivo Mesófilo MA 4001"]],
  ["cuajos-fermentos-cultivos","como-hacer-queso-feta-griego-en-salmuera-en-casa","como hacer queso feta griego","Cómo Hacer Queso Feta Artesanal de Oveja y Cabra en Salmuera",["Molde Cuadrado Feta","Pesasales Areómetro Baumé"]],
  ["cuajos-fermentos-cultivos","como-hacer-queso-majorero-cabra-con-pimenton","como hacer queso majorero pimenton","Cómo Hacer Queso de Cabra Estilo Majorero Untado en Pimentón",["Molde Cilíndrico 1 kg","Lipasa en Polvo"]],
  ["cuajos-fermentos-cultivos","como-hacer-queso-zamorano-y-tronchon-tradicional","como hacer queso zamorano tronchon","Queso Estilo Zamorano y Tronchón: Técnica con Leche de Oveja",["Molde Manchego con Pleita","Cuajo Natural"]],
  ["cuajos-fermentos-cultivos","como-hacer-queso-afuegal-pitu-coagulacion-lactica","como hacer queso afuegal pitu","Cómo Hacer Queso Estilo Afuega'l Pitu de Coagulación Láctica",["Regency Wraps Grade 90","Cultivo Mesófilo MA 4001"]],
  ["cuajos-fermentos-cultivos","por-que-el-queso-queda-amargo-proteolisis","por que el queso queda amargo","Por Qué el Queso Queda Amargo: Exceso de Cuajo y Soluciones",["Cuajo Chr. Hansen CHY-MAX","Smart Weigh GEM20 0.01g"]],
  ["cuajos-fermentos-cultivos","por-que-el-queso-chirria-o-queda-gomoso","queso gomoso chirria dientes solucion","Por Qué el Queso Queda Gomoso o Chirría en los Dientes",["Apera PH60S","Cultivo Mesófilo MA 4001"]],
  ["cuajos-fermentos-cultivos","como-hacer-fermento-madre-suero-fermento-natural","fermento madre suero natural queso","Cómo Preparar un Fermento Madre Natural y Suero-Fermento",["Danisco Choozit MA 4001","ThermoPro TP03H"]],
  ["cuajos-fermentos-cultivos","como-almacenar-fermentos-y-cuajo-para-no-perder-fuerza","como conservar fermentos y cuajo queso","Cómo Conservar Cultivos Lácticos y Cuajo Sin Perder Actividad",["Cuajo Líquido Nievi","Danisco Choozit TA 61"]],
  ["cuajos-fermentos-cultivos","papel-de-geotrichum-candidum-y-brevibacterium-linens","geotrichum candidum brevibacterium linens queso","Geotrichum candidum y Brevibacterium linens en Corteza Lavada",["Penicillium candidum Danisco","Esterillas Drenaje"]],
  ["cuajos-fermentos-cultivos","que-es-coagulacion-enzimatica-vs-coagulacion-lactica","coagulacion enzimatica vs lactica queso","Coagulación Enzimática vs Láctica: Texturas y Diferencias",["Cuajo Chr. Hansen CHY-MAX","Cultivo Mesófilo MA 4001"]],
  ["cuajos-fermentos-cultivos","como-usar-lipasa-para-aroma-picante-en-quesos","como usar lipasa en quesos","Cómo Usar Lipasa de Cabrito o Cordero para Aromas Intensos",["Lipasa en Polvo Alimentaria","Smart Weigh GEM20"]],
  ["cuajos-fermentos-cultivos","estandarizacion-relacion-grasa-proteina-leche-quesera","relacion grasa proteina leche queso","Cómo Estandarizar la Relación Grasa/Proteína de la Leche",["Refractómetro Brix ATC","Lactodensímetro Quevenne"]],
  ["cuajos-fermentos-cultivos","como-evitar-bacteriofagos-en-fermentacion-quesera","bacteriofagos fermentacion queso","Bacteriófagos en Quesería: Por Qué Se Detiene la Acidificación",["Star San Five Star","Danisco Choozit MA 4001"]],

  // CLUSTER 5: ollas-telas-utensilios-cuajada (18) — Curd handling, cutting, whey & salting
  ["ollas-telas-utensilios-cuajada","tamano-corte-cuajada-nuez-maiz-arroz-humedad","tamano corte cuajada humedad queso","Tamaño del Corte de Cuajada (Nuez, Maíz, Arroz) y Humedad Final",["Lira Corta Cuajada Inox","Victorinox Hoja Lisa 30 cm"]],
  ["ollas-telas-utensilios-cuajada","tecnica-lavado-cuajada-agua-caliente-gouda-edam","lavado de cuajada agua caliente gouda","Lavado de Cuajada con Agua Caliente: Técnica Gouda y Colby",["Olla Acero Inoxidable Lacor 15L","ThermoPro TP17"]],
  ["ollas-telas-utensilios-cuajada","como-preparar-y-mantener-salmuera-saturada-queso","como preparar salmuera para queso","Cómo Preparar, Saturar y Mantener una Salmuera al 18–22%",["Pesasales Areómetro Baumé","Sal Sin Yodo Quesería"]],
  ["ollas-telas-utensilios-cuajada","salado-en-seco-vs-salado-en-masa-vs-salmuera","salado en seco vs salmuera queso","Salado en Seco vs en Masa vs Baño de Salmuera: Tiempos por Kg",["Sal Sin Yodo Quesería","Pesasales Baumé"]],
  ["ollas-telas-utensilios-cuajada","como-aprovechar-suero-dulce-y-suero-acido-queseria","que hacer con el suero del queso","10 Formas de Aprovechar el Suero Dulce y Ácido Tras Hacer Queso",["Anelli Lodi Cesta Ricotta","Olla Baño María Lacor"]],
  ["ollas-telas-utensilios-cuajada","como-lavar-desinfectar-y-hervir-telas-de-queseria","como lavar tela de queseria","Cómo Lavar, Desinfectar y Reutilizar Telas de Quesería",["Regency Wraps Grade 90","Chemipro OXI"]],
  ["ollas-telas-utensilios-cuajada","por-que-no-usar-ollas-aluminio-hierro-para-queso","ollas aluminio para hacer queso","Por Qué No Debes Usar Ollas de Aluminio ni Cobre Sin Estañar",["Olla Acero Inoxidable Lacor 15L","Pujadas Inox Pro"]],
  ["ollas-telas-utensilios-cuajada","como-evitar-que-se-pegue-o-queme-leche-en-olla","evitar quemar leche hacer queso","Cómo Evitar Que Se Queme la Leche al Calentar Grandes Lotes",["Lacor Cazo Baño María","Weck WAT 24A"]],
  ["ollas-telas-utensilios-cuajada","agitacion-cuajada-como-evitar-polvo-y-perdida-grasa","agitacion cuajada perdida rendimiento","Agitación Correcta de la Cuajada para No Perder Grasa ni Peso",["Lira Corta Cuajada Inox","Espumadera Perforada Lacor"]],
  ["ollas-telas-utensilios-cuajada","preprensado-bajo-suero-para-pasta-cerrada-sin-ojos","preprensado bajo suero queso","Pre-Prensado Bajo Suero: El Secreto de la Pasta Sin Ojos Mecánicos",["Cubeta Gastronorm Perforada Pujadas","Molde con Seguidor 2 kg"]],
  ["ollas-telas-utensilios-cuajada","como-rejuvenecer-y-pasteurizar-salmuera-usada","como pasteurizar mantener salmuera vieja","Cómo Filtrar y Pasteurizar una Salmuera Usada para Meses",["Regency Wraps Grade 90","Pesasales Baumé"]],
  ["ollas-telas-utensilios-cuajada","diferencia-suero-verde-claro-vs-suero-lechoso","suero lechoso al cortar cuajada","Suero Transparente Verdoso vs Suero Lechoso: Qué Indica",["Lira Corta Cuajada Inox","Cloruro de Calcio 33%"]],
  ["ollas-telas-utensilios-cuajada","como-moldear-cuajada-caliente-sin-enfriar-pasta","moldear cuajada caliente queso","Cómo Mantener la Temperatura al Moldear Quesos de Pasta Cocida",["Cubeta Gastronorm Pujadas","ThermoPro TP03H"]],
  ["ollas-telas-utensilios-cuajada","drenaje-gravedad-vs-drenaje-asistido-quesos-blandos","drenaje gravedad quesos blandos","Drenaje por Gravedad en Quesos Blandos: Tiempos y Volteos",["Esterillas Drenaje Polipropileno","Anelli Lodi Cestas"]],
  ["ollas-telas-utensilios-cuajada","agua-clorada-en-queseria-como-declorar-diluir-cuajo","agua sin cloro diluir cuajo queso","Por Qué el Cloro del Grifo Destruye el Cuajo y Cómo Evitarlo",["Cuajo Líquido Nievi","Cloruro de Calcio 33%"]],
  ["ollas-telas-utensilios-cuajada","equipo-basico-para-lotes-de-10-vs-50-litros-leche","equipo hacer queso 10 litros vs 50 litros","Qué Equipo Necesitas para 10 Litros vs 50 Litros de Leche",["Lacor Olla 15L","Royal Catering Marmita 30L"]],
  ["ollas-telas-utensilios-cuajada","como-hacer-queso-provolone-hilado-y-ahumado","como hacer queso provolone casero","Cómo Hacer Queso Provolone Artesanal Hilado y Ahumado",["Guantes Térmicos Nitrilo","Apera PH60S"]],
  ["ollas-telas-utensilios-cuajada","como-hacer-queso-raclette-alpino-corteza-lavada","como hacer queso raclette artesanal","Cómo Hacer Queso Raclette Alpino de Corteza Lavada en Casa",["Prensa Madera Muelles","Esterillas Maduración"]],

  // CLUSTER 6: maduracion-cavas-conservacion (20) — Cheese caves, rinds, defects & storage
  ["maduracion-cavas-conservacion","como-construir-cava-maduracion-quesos-casera","como hacer cava maduracion quesos casera","Cómo Montar una Cava de Maduración de Quesos en Casa",["Inkbird ITC-308 WiFi","Inkbird IHC-200"]],
  ["maduracion-cavas-conservacion","temperatura-y-humedad-ideal-madurar-cada-queso","temperatura humedad madurar queso","Temperatura y Humedad Relativa Ideal para Cada Familia de Queso",["Inkbird ITC-608T","Govee H5075"]],
  ["maduracion-cavas-conservacion","como-encerar-queso-artesanal-paso-a-paso-sin-burbujas","como encerar queso artesanal","Cómo Encerar un Queso Artesanal Sin Burbujas ni Moho Interno",["Cera Roja Microcristalina","Brocha Cerda Natural"]],
  ["maduracion-cavas-conservacion","como-madurar-queso-al-vacio-guia-completa","como madurar queso al vacio","Cómo Madurar Quesos Semicurados y Curados al Vacío",["FoodSaver FFS017X","Bolsas Gofradas BPA-Free"]],
  ["maduracion-cavas-conservacion","corteza-natural-aceite-oliva-pimenton-romero-ceniza","corteza natural aceite pimenton queso","Cortezas Naturales: Aceite de Oliva, Manteca, Pimentón y Ceniza",["Cepillos Vikan Corteza","Esterillas Maduración"]],
  ["maduracion-cavas-conservacion","vendado-tradicional-tela-manteca-clothbound-cheddar","queso vendado tela manteca clothbound","Técnica Clothbound: Cómo Vendar un Queso con Tela y Manteca",["Regency Wraps Grade 90","Prensa Holandesa Madera"]],
  ["maduracion-cavas-conservacion","volteo-y-cepillado-diario-ruedas-en-cava","volteo cepillado quesos maduracion","Calendario de Volteo, Oreao y Cepillado Durante la Maduración",["Cepillos Alimentarios Vikan","Esterillas Drenaje"]],
  ["maduracion-cavas-conservacion","por-que-se-agrieta-o-raja-corteza-del-queso","por que se agrieta corteza queso","Por Qué Se Agrieta la Corteza del Queso y Cómo Repararla",["Inkbird IHC-200","Cera Microcristalina"]],
  ["maduracion-cavas-conservacion","corteza-viscosa-piel-de-sapo-slip-skin-camembert","slip skin piel de sapo camembert","Corteza Viscosa o Slip Skin en Camembert: Causas y Solución",["Govee H5075","Papel Dúplex Transpirable"]],
  ["maduracion-cavas-conservacion","hinchazon-precoz-vs-hinchazon-tardia-quesos","hinchazon precoz tardia queso defectos","Hinchazón Precoz (Coliformes) vs Tardía (Butírica) en Quesos",["Star San Five Star","ThermoPro TP17"]],
  ["maduracion-cavas-conservacion","moho-en-el-queso-cual-es-seguro-y-cual-desechar","moho en el queso se puede comer","Moho en el Queso: Cómo Distinguir el Benigno del Peligroso",["Cepillos Alimentarios Vikan","Tupperware CheeSmart"]],
  ["maduracion-cavas-conservacion","acaros-del-queso-y-manchas-rosadas-en-cava","acaros del queso manchas rosadas cava","Ácaros del Queso y Manchas Rosadas/Negras en la Cava: Control",["Govee H5075","Star San Five Star"]],
  ["maduracion-cavas-conservacion","como-conservar-queso-en-nevera-segun-variedad","como conservar queso en la nevera","Cómo Conservar Cada Tipo de Queso en la Nevera Sin Resecarlo",["Tupperware CheeSmart","Papel Dúplex Transpirable"]],
  ["maduracion-cavas-conservacion","se-puede-congelar-el-queso-que-variedades-resisten","se puede congelar el queso","¿Se Puede Congelar el Queso? Variedades Aptas y Cómo Hacerlo",["FoodSaver FFS017X","Cecotec SealVac Steel"]],
  ["maduracion-cavas-conservacion","secado-oreo-previo-a-la-cava-cuantas-horas","oreo secado queso antes de madurar","El Oreo Previo a la Cava: Horas Exactas Antes de Encerar",["Esterillas Drenaje Polipropileno","ThermoPro TP55"]],
  ["maduracion-cavas-conservacion","ventilacion-y-control-amoniaco-en-cheese-cave","ventilacion amoniaco cava quesos","Ventilación y Eliminación de Amoníaco en Cavas de Queso",["Inkbird IHC-200","Govee H5075"]],
  ["maduracion-cavas-conservacion","madurar-quesos-en-cajas-hermeticas-dentro-de-nevera","madurar queso cajas hermeticas nevera","Maduración en Cajas con Rejilla: Alternativa Sin Humidificador",["Cajas Maduración con Rejilla","Inkbird ITC-308"]],
  ["maduracion-cavas-conservacion","por-que-suda-grasa-un-queso-en-maduracion","queso suda grasa maduracion","Por Qué Suda Grasa un Queso en Cava y Cómo Corregirlo",["Inkbird ITC-308 WiFi","Govee H5075"]],
  ["maduracion-cavas-conservacion","tiempo-maduracion-optimo-tierno-semicurado-curado-anejo","tiempos maduracion tierno semicurado curado anejo","Tiempos de Maduración: Tierno, Semicurado, Curado y Añejo",["Inkbird ITC-608T","FoodSaver FFS017X"]],
  ["maduracion-cavas-conservacion","como-evitar-contaminacion-cruzada-mohos-azules-cava","contaminacion cruzada moho azul cava","Cómo Evitar Que el Moho Azul Contamine Otros Quesos en Cava",["Cajas Maduración con Rejilla","Papel Dúplex Transpirable"]],

  // CLUSTER 7: corte-cuchillos-servicio-queso (15) — Cutting, tasting, pairing & serving
  ["corte-cuchillos-servicio-queso","como-cortar-cada-tipo-de-queso-sin-desmoronar","como cortar cada tipo de queso","Cómo Cortar Cada Tipo de Queso (Cuñas, Bastones y Flores)",["Boska Monaco+ Set","Arcos Doble Mango 26 cm"]],
  ["corte-cuchillos-servicio-queso","temperatura-ideal-servir-quesos-artesanales","temperatura ideal servir queso","A Qué Temperatura Servir los Quesos para Máximo Aroma",["Boska Tabla Roble","Campana de Cristal Quesos"]],
  ["corte-cuchillos-servicio-queso","como-armar-tabla-de-quesos-profesional-orden-cata","como armar una tabla de quesos","Cómo Montar una Tabla de Quesos Artesanales y Orden de Cata",["Tabla Quesos Acacia","Boska Monaco+ Set"]],
  ["corte-cuchillos-servicio-queso","que-cuchillo-usar-para-queso-blando-azul-y-duro","que cuchillo usar para cada queso","Guía de Cuchillos Queseros: Qué Hoja Usar en Cada Pasta",["Arcos Riviera Hoja Perforada","Arcos Doble Mango 26 cm"]],
  ["corte-cuchillos-servicio-queso","como-usar-girolle-para-flores-tete-de-moine","como usar girolle tete de moine","Cómo Usar la Girolle para Sacar Flores Perfectas de Queso",["Boska Girolle Roble","Boska Campana de Vidrio"]],
  ["corte-cuchillos-servicio-queso","que-son-cristales-tirosina-en-quesos-anejos","cristales blancos queso curado tirosina","Qué Son los Cristales Crujientes (Tirosina) en Quesos Añejos",["Arcos Doble Mango 26 cm","Microplane Master Series"]],
  ["corte-cuchillos-servicio-queso","como-fundir-queso-raclette-y-fondue-sin-cortarse","como fundir queso raclette fondue","Ciencia del Fundido: Por Qué Unos Quesos Se Cortan y Otros No",["Boska Milano Rebanador","Microplane Master Series"]],
  ["corte-cuchillos-servicio-queso","maridaje-quesos-artesanales-vinos-cervezas-mieles","maridaje quesos artesanales vinos cervezas","Maridaje de Quesos Artesanales con Vinos, Cervezas y Mieles",["Tabla de Quesos Pizarra","Boska Monaco+ Set"]],
  ["corte-cuchillos-servicio-queso","como-mantener-y-cambiar-alambre-lira-de-queso","cambiar alambre cortador de queso","Cómo Tensar y Reemplazar el Alambre de tu Lira Corta-Quesos",["Prodyne Tabla Alambre","WMF Profi Plus Lira"]],
  ["corte-cuchillos-servicio-queso","se-come-la-corteza-del-queso-cuales-si-y-no","se come la corteza del queso","¿Se Come la Corteza del Queso? Guía por Tipo de Afinado",["Boska Monaco+ Set","Cera Microcristalina"]],
  ["corte-cuchillos-servicio-queso","como-recuperar-queso-curado-demasiado-seco","como recuperar queso curado seco","Cómo Aprovechar y Recuperar un Queso Curado Demasiado Seco",["Microplane Master Series","Zyliss Classic Rallador"]],
  ["corte-cuchillos-servicio-queso","diferencia-queso-artesanal-leche-cruda-vs-industrial","queso artesanal vs queso industrial","Queso Artesanal vs Industrial: Diferencias en Sabor y Textura",["Boska Tabla Roble","Arcos Cuchillo Queso"]],
  ["corte-cuchillos-servicio-queso","cual-es-la-racion-de-queso-por-persona-en-eventos","gramos queso por persona tabla eventos","Cuántos Gramos de Queso Calcular por Persona en una Tabla",["Steinberg Systems Báscula Inox","Tabla de Quesos Bambú"]],
  ["corte-cuchillos-servicio-queso","como-afilar-y-limpiar-cuchillos-queseros-inox","como limpiar afilar cuchillos queso","Cómo Limpiar y Mantener Cuchillos y Tablas de Madera Queseras",["Arcos Riviera Hoja Perforada","Cepillos Vikan"]],
  ["corte-cuchillos-servicio-queso","familias-oficiales-de-quesos-del-mundo-clasificacion","clasificacion familias de quesos","Las 7 Familias de Quesos del Mundo: Guía Visual y Técnica",["Boska Monaco+ Set","Campana Cristal Quesos"]],

  // CLUSTER 8: higiene-limpieza-emprendimiento-quesero (17) — Yield, costing, pricing, HACCP & micro-dairy business
  ["higiene-limpieza-emprendimiento-quesero","cuantos-litros-leche-para-hacer-un-kilo-de-queso","cuantos litros de leche para un kilo de queso","Cuántos Litros de Leche Se Necesitan para 1 Kilo de Queso",["Lactodensímetro Quevenne","Steinberg Systems Báscula Inox"]],
  ["higiene-limpieza-emprendimiento-quesero","formula-van-slyke-rendimiento-quesero-explicada","formula van slyke rendimiento queso","Fórmula de Van Slyke Explicada para Predecir tu Rendimiento",["Refractómetro Brix ATC","Lactodensímetro Quevenne"]],
  ["higiene-limpieza-emprendimiento-quesero","como-calcular-costo-produccion-por-kilo-de-queso","como calcular costo produccion queso artesanal","Cómo Calcular el Costo Real por Kilo de Queso Artesanal",["Steinberg Systems Báscula Inox","Phomemo M110 Etiquetadora"]],
  ["higiene-limpieza-emprendimiento-quesero","como-fijar-precio-de-venta-quesos-artesanales","como fijar precio venta queso artesanal","Cómo Fijar el Precio de Venta de tus Quesos (Directo y Tiendas)",["Phomemo M110 Etiquetadora","FoodSaver FFS017X"]],
  ["higiene-limpieza-emprendimiento-quesero","como-calcular-merma-maduracion-impacto-rentabilidad","merma maduracion queso rentabilidad","Cómo Impacta la Merma de Maduración en tu Margen Real",["Steinberg Systems Báscula Inox","Cera Microcristalina"]],
  ["higiene-limpieza-emprendimiento-quesero","como-montar-microqueseria-artesanal-rentable","como montar una microqueseria artesanal","Cómo Montar una Microquesería Artesanal: Flujo y Equipamiento",["Royal Catering Marmita 30L","Hanna HI98165"]],
  ["higiene-limpieza-emprendimiento-quesero","protocolo-limpieza-alcalina-acida-piedra-de-leche","como quitar piedra de leche acero inoxidable","Protocolo Alcalino y Ácido para Eliminar la Piedra de Leche",["PBW Five Star","Star San Five Star"]],
  ["higiene-limpieza-emprendimiento-quesero","diferencia-limpiar-vs-desinfectar-en-queseria","diferencia limpiar y desinfectar queseria","Limpiar vs Desinfectar en Quesería: Errores que Contaminan",["Star San Five Star","Chemipro OXI"]],
  ["higiene-limpieza-emprendimiento-quesero","regla-60-dias-maduracion-quesos-leche-cruda","regla 60 dias quesos leche cruda","Seguridad en Leche Cruda: Regla de los 60 Días y Patógenos",["Hanna HI98165","Inkbird ITC-608T"]],
  ["higiene-limpieza-emprendimiento-quesero","plan-appcc-haccp-basico-para-queseria-artesanal","plan appcc haccp queseria artesanal","Plan APPCC / HACCP Básico para Queserías Artesanales",["Apera PH60S-Z","Govee H5075"]],
  ["higiene-limpieza-emprendimiento-quesero","como-detectar-leche-aguada-o-mastitis-antes-de-cuajar","detectar leche aguada lactodensimetro","Cómo Detectar Leche Aguada o con Antibióticos Antes de Cuajar",["Lactodensímetro Quevenne","Acidímetro Dornic"]],
  ["higiene-limpieza-emprendimiento-quesero","trazabilidad-lotes-y-etiquetado-obligatorio-quesos","etiquetado trazabilidad lotes queso artesanal","Trazabilidad de Lotes y Etiquetado Obligatorio en Quesos",["Phomemo M110 Etiquetadora","FoodSaver FFS017X"]],
  ["higiene-limpieza-emprendimiento-quesero","errores-financieros-al-emprender-venta-de-quesos","errores negocio quesos artesanales","7 Errores Financieros al Emprender un Negocio de Quesos",["Steinberg Systems Báscula Inox","Phomemo M110"]],
  ["higiene-limpieza-emprendimiento-quesero","codigo-colores-cepillos-higiene-obrador-lacteo","codigo colores cepillos higiene alimentaria","Código de Colores en Cepillos y Zonas Limpias del Obrador",["Cepillos Alimentarios Vikan","Delantal TPU Impermeable"]],
  ["higiene-limpieza-emprendimiento-quesero","quesos-mas-rentables-para-vender-en-microqueseria","quesos mas rentables para vender","Qué Variedades de Queso Son Más Rentables para Emprender",["Molde Queso Manchego 2 kg","VEVOR Prensa Inox"]],
  ["higiene-limpieza-emprendimiento-quesero","como-enviar-quesos-artesanales-en-frio-sin-estropearse","como enviar queso refrigerado paqueteria","Cómo Empaquetar y Enviar Quesos Artesanales en Frío",["FoodSaver FFS017X","Bolsas Gofradas BPA-Free"]],
  ["higiene-limpieza-emprendimiento-quesero","control-agua-y-drenajes-en-pequeno-obrador-lacteo","gestion suero drenajes microqueseria","Gestión de Aguas, Suero y Drenajes en una Microquesería",["PBW Five Star","Delantal TPU Impermeable"]],
];

if (RAW_TRANS.length !== 150) {
  throw new Error(`RAW_TRANS must be 150, got ${RAW_TRANS.length}`);
}
if (RAW_INFO.length !== 150) {
  throw new Error(`RAW_INFO must be 150, got ${RAW_INFO.length}`);
}

const withImgCount = RAW_TRANS.filter((r) => Boolean(r[6])).length;
if (withImgCount !== 20) {
  throw new Error(`Expected exactly 20 visualBrief items, got ${withImgCount}`);
}

// Build normalized objects
const transItems = RAW_TRANS.map((r) => {
  const [cluster, subtype, slug, primaryKeyword, title, brandsModels, visualBrief] = r;
  const hasImg = Boolean(visualBrief);
  const topPair = brandsModels.slice(0, 2).join(" y ");
  const metaDesc =
    subtype === "single-product"
      ? `Análisis real de ${brandsModels[0]} para quesería artesanal: especificaciones técnicas, pros y contras y comparativa frente a ${brandsModels[1]} en Amazon.`
      : subtype === "vs-comparison"
        ? `Comparativa directa ${brandsModels[0]} vs ${brandsModels[1]}: analizamos materiales, precisión en quesería, precio y cuál conviene comprar en Amazon.`
        : subtype === "brand"
          ? `Guía completa de ${title.split(":")[0]}: comparamos sus modelos reales (${topPair}) y qué gama elegir en Amazon España y USA/Latam.`
          : `Comparativa experta de ${primaryKeyword}: probamos y comparamos ${topPair} y otros modelos reales en Amazon España y USA/Latam.`;

  return {
    type: "transactional",
    transactionalSubtype: subtype,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      ...brandsModels.slice(0, 3).map((m) => m.toLowerCase()),
      "amazon espana",
      "queseria artesanal",
    ],
    searchIntentSummary: `Página transaccional (${subtype}) optimizada para "${primaryKeyword}" con modelos reales de Amazon`,
    title,
    metaDescription: metaDesc.slice(0, 155),
    amazonBrandsModels: brandsModels,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: hasImg,
    uniqueVisualBrief: hasImg ? visualBrief : null,
  };
});

const infoItems = RAW_INFO.map((r) => {
  const [cluster, slug, primaryKeyword, title, brandsModels] = r;
  const metaDesc = `Guía práctica paso a paso sobre ${primaryKeyword}: temperaturas exactas, control de pH, tabla técnica, errores comunes y equipo recomendado en Amazon.`;
  return {
    type: "informational",
    transactionalSubtype: null,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      primaryKeyword,
      ...brandsModels.slice(0, 2).map((m) => m.toLowerCase()),
      "hacer queso artesanal",
    ],
    searchIntentSummary: `Guía informativa experta basada en tendencias de búsqueda para "${primaryKeyword}"`,
    title,
    metaDescription: metaDesc.slice(0, 155),
    amazonBrandsModels: brandsModels,
    minWords: 850,
    targetWords: "900-1300",
    requiresImage: false,
    uniqueVisualBrief: null,
  };
});

// Select 60 Day-1 articles: 30 transactional (all 20 with images + 10 extra spread across clusters) + 30 informational (3-4 per cluster)
const CLUSTERS = [
  "kits-hacer-queso",
  "prensas-moldes-queso",
  "termometros-medidores-ph",
  "cuajos-fermentos-cultivos",
  "ollas-telas-utensilios-cuajada",
  "maduracion-cavas-conservacion",
  "corte-cuchillos-servicio-queso",
  "higiene-limpieza-emprendimiento-quesero",
];

const day1Trans = [];
const vaultTransPool = [];

// First pick all 20 requiresImage=true items
for (const it of transItems) {
  if (it.requiresImage) day1Trans.push(it);
}

// Target total Day-1 trans per cluster so every cluster has 3 or 4 Day-1 transactional (sum = 30)
const targetDay1TransPerCluster = {
  "kits-hacer-queso": 4,
  "prensas-moldes-queso": 4,
  "termometros-medidores-ph": 4,
  "cuajos-fermentos-cultivos": 4,
  "ollas-telas-utensilios-cuajada": 4,
  "maduracion-cavas-conservacion": 4,
  "corte-cuchillos-servicio-queso": 3,
  "higiene-limpieza-emprendimiento-quesero": 3,
};

const day1TransSet = new Set(day1Trans.map((x) => x.slug));
for (const c of CLUSTERS) {
  let have = day1Trans.filter((x) => x.cluster === c).length;
  const want = targetDay1TransPerCluster[c];
  for (const it of transItems) {
    if (it.cluster !== c || day1TransSet.has(it.slug)) continue;
    if (have < want) {
      day1Trans.push(it);
      day1TransSet.add(it.slug);
      have++;
    }
  }
}
for (const it of transItems) {
  if (!day1TransSet.has(it.slug)) vaultTransPool.push(it);
}

// Target Day-1 info per cluster (sum = 30 -> total Day-1 = 60, 7-8 per cluster)
const targetDay1InfoPerCluster = {
  "kits-hacer-queso": 4,
  "prensas-moldes-queso": 4,
  "termometros-medidores-ph": 4,
  "cuajos-fermentos-cultivos": 4,
  "ollas-telas-utensilios-cuajada": 3,
  "maduracion-cavas-conservacion": 4,
  "corte-cuchillos-servicio-queso": 3,
  "higiene-limpieza-emprendimiento-quesero": 4,
};

const day1Info = [];
const vaultInfoPool = [];
const day1InfoSet = new Set();
for (const c of CLUSTERS) {
  let have = 0;
  const want = targetDay1InfoPerCluster[c];
  for (const it of infoItems) {
    if (it.cluster !== c) continue;
    if (have < want) {
      day1Info.push(it);
      day1InfoSet.add(it.slug);
      have++;
    }
  }
}
for (const it of infoItems) {
  if (!day1InfoSet.has(it.slug)) vaultInfoPool.push(it);
}

if (day1Trans.length !== 30 || day1Info.length !== 30) {
  throw new Error(`Day1 mismatch: trans=${day1Trans.length}, info=${day1Info.length}`);
}
if (vaultTransPool.length !== 120 || vaultInfoPool.length !== 120) {
  throw new Error(`Vault mismatch: trans=${vaultTransPool.length}, info=${vaultInfoPool.length}`);
}

// Round-Robin scheduling for 120 days (2 items/day: 1 transactional + 1 informational from DIFFERENT clusters)
function groupByCluster(arr) {
  const m = new Map(CLUSTERS.map((c) => [c, []]));
  for (const it of arr) m.get(it.cluster).push(it);
  return m;
}

const transQueues = groupByCluster(vaultTransPool);
const infoQueues = groupByCluster(vaultInfoPool);

function popLargestQueue(queues, excludeCluster = null) {
  let bestC = null;
  let bestLen = -1;
  for (const [c, q] of queues.entries()) {
    if (c === excludeCluster) continue;
    if (q.length > bestLen) {
      bestLen = q.length;
      bestC = c;
    }
  }
  if (!bestC || bestLen <= 0) {
    for (const [c, q] of queues.entries()) {
      if (q.length > 0) return q.shift();
    }
    return null;
  }
  return queues.get(bestC).shift();
}

const vaultDays = [];
for (let day = 1; day <= 120; day++) {
  const releaseAt = addDays(LAUNCH_DATE, day);
  const tItem = popLargestQueue(transQueues, null);
  const iItem = popLargestQueue(infoQueues, tItem ? tItem.cluster : null);
  if (!tItem || !iItem) throw new Error(`Ran out of vault items on day ${day}`);
  vaultDays.push({ releaseAt, tItem, iItem });
}

// Resolve any final-day same-cluster collision cleanly by swapping with an earlier day
for (let i = 0; i < vaultDays.length; i++) {
  if (vaultDays[i].tItem.cluster === vaultDays[i].iItem.cluster) {
    for (let j = vaultDays.length - 1; j >= 0; j--) {
      if (
        j !== i &&
        vaultDays[j].iItem.cluster !== vaultDays[i].tItem.cluster &&
        vaultDays[i].iItem.cluster !== vaultDays[j].tItem.cluster
      ) {
        const tmp = vaultDays[i].iItem;
        vaultDays[i].iItem = vaultDays[j].iItem;
        vaultDays[j].iItem = tmp;
        break;
      }
    }
  }
}

const vaultScheduled = [];
for (const d of vaultDays) {
  vaultScheduled.push({ ...d.tItem, seoStatus: "vault", releaseAt: d.releaseAt });
  vaultScheduled.push({ ...d.iItem, seoStatus: "vault", releaseAt: d.releaseAt });
}

const ordered = [
  ...day1Trans.map((x) => ({ ...x, seoStatus: "indexed", releaseAt: LAUNCH_DATE })),
  ...day1Info.map((x) => ({ ...x, seoStatus: "indexed", releaseAt: LAUNCH_DATE })),
  ...vaultScheduled,
];

// Assign numeric IDs and valid relatedClusterSlugs (strictly releaseAt <= own releaseAt)
const finalPlan = ordered.map((item, idx) => {
  const eligibleSameCluster = ordered.filter(
    (cand) =>
      cand.slug !== item.slug &&
      cand.cluster === item.cluster &&
      cand.releaseAt <= item.releaseAt
  );
  const eligibleOtherDay1 = ordered.filter(
    (cand) =>
      cand.slug !== item.slug &&
      cand.cluster !== item.cluster &&
      cand.seoStatus === "indexed" &&
      cand.requiresImage === true
  );

  // Pick up to 4 same-cluster + 1 cross-cluster pillar (all releaseAt <= own releaseAt)
  const samePicked = eligibleSameCluster.slice(0, 4).map((x) => x.slug);
  const crossPicked = eligibleOtherDay1[idx % eligibleOtherDay1.length]?.slug;
  const relatedClusterSlugs = [...samePicked, ...(crossPicked ? [crossPicked] : [])];

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs,
    amazonBrandsModels: item.amazonBrandsModels,
    minWords: item.minWords,
    targetWords: item.targetWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: "pending",
  };
});

fs.writeFileSync(
  OUT_PATH,
  "[\n" + finalPlan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n",
  "utf8"
);

console.log(`Generated data/seo-plan.json with ${finalPlan.length} entries.`);
