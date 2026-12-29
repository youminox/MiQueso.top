# MiQueso.top

Guía independiente en español especializada en la elaboración de quesos artesanales para aficionados a la gastronomía y emprendedores. Incluye una portada cinemática interactiva inspirada en **Ravel Scroll Film** adaptada a la quesería artesanal (escenario fijado `700svh` a 60fps con curva monótona cúbica de Hermite, riel rotatorio con rueda de queso encerada en carmesí y trazo continuo SVG auto-dibujable), una **Calculadora Interactiva de Rendimiento Lácteo, Costos de Producción y Precio de Venta** (`/calculadora-rendimiento/` y `#calculadora`), y **300 artículos SEO verificados** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa estricta `server-only`).
- **Calculadora de Rendimiento, Costos y PVP (`/calculadora-rendimiento/` y Home `#calculadora`):** 18 presets de variedades reales (Queso Fresco/Blanco, Burgos, Mozzarella, Oaxaca/Quesillo, Panela/Costeño, Ricotta, Queso Crema/Labneh, Halloumi/Paneer, Feta, Cabra Crottin, Camembert/Brie, Gouda, Manchego semicurado y curado, Cheddar, Queso Azul, Gruyère y Parmesano), 5 tipos de leche (vaca estándar, vaca Jersey, cabra, oveja y búfala) con ajuste fino de grasa/proteína (fórmula Van Slyke), merma de maduración, escandallo completo en 6 monedas (`€`, `USD`, `MXN`, `COP`, `PEN`, `ARS`), márgenes directo y mayorista y recomendación contextual de equipos en Amazon.
- **300 Artículos Únicos (0% Canibalización · 8 Especialidades Queseras):**
  - **150 artículos transaccionales** (`16 top-ranking`, `74 single-product`, `29 product-type`, `14 brand`, `17 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas técnicas reales, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **150 artículos informativos** basados en tendencias reales de búsqueda en español (Google Trends España y Latinoamérica: recetas paso a paso, ciencia del pH y floculación, cava casera Inkbird, diagnóstico de defectos, rendimiento y rentabilidad en microqueserías) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **60 artículos activos el Día 1 (20%)** + **240 artículos en bóveda (80%)** liberándose automáticamente a **2 artículos diarios (60/mes = 20% mensual)** durante 120 días consecutivos en orden Round-Robin entre las 8 especialidades.
- **Chat IA en Español (`gpt-4o-mini`) + Rastreo 100% de Clics Amazon:** conectado a Supabase (`miqueso-chat`, tablas `miqueso_chat_*`) con detector global no bloqueante (`sendBeacon` / `keepalive`, 0 ms) y panel completo en `charlielingan.com/es/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página oficial del propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario ISR de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 300 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica completa (300 artículos, 20 WebP `< 100 KB`, Amazon, click tracker, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope duro de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
