"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";

interface StarCheeseEquipment {
  id: string;
  name: string;
  badge: string;
  category: string;
  highlight: string;
  queryES: string;
  queryUS: string;
  reviewSlug: string;
  icon: string;
}

const STAR_EQUIPMENT: StarCheeseEquipment[] = [
  {
    id: "apera-ph60s",
    name: "Apera Instruments PH60S",
    badge: "Control de pH",
    category: "Medidor pH de lanza",
    highlight:
      "Sonda de lanza específica para cuajada, mozzarella e hilado preciso entre pH 5,15 y 5,30.",
    queryES: "Apera Instruments PH60S",
    queryUS: "Apera Instruments PH60S",
    reviewSlug: "apera-instruments-ph60s-medidor-ph-queso",
    icon: "🧪",
  },
  {
    id: "lekue-cheese-maker",
    name: "Lékué Cheese Maker",
    badge: "Top Principiantes",
    category: "Kit queso fresco",
    highlight:
      "Elabora queso fresco en casa en 15 minutos con 1 litro de leche fresca, sin cuajo ni prensa.",
    queryES: "Lékué Cheese Maker",
    queryUS: "Lekue Cheese Maker",
    reviewSlug: "lekue-cheese-maker-opiniones-analisis",
    icon: "🧀",
  },
  {
    id: "inkbird-itc308",
    name: "Inkbird ITC-308 WiFi",
    badge: "Cava de Maduración",
    category: "Termostato digital",
    highlight:
      "Convierte cualquier nevera en una cava estable a 11–13 °C con alertas desde el móvil.",
    queryES: "Inkbird ITC 308 WiFi",
    queryUS: "Inkbird ITC-308 WiFi Temperature Controller",
    reviewSlug: "mejores-controladores-temperatura-humedad-cava-quesos",
    icon: "❄️",
  },
  {
    id: "thermopro-tp17",
    name: "ThermoPro TP17 Doble Sonda",
    badge: "Precisión en Olla",
    category: "Termómetro lácteo",
    highlight:
      "Control continuo de pasteurización (63 °C) y temperatura exacta de cuajado (32–35 °C) con alarma.",
    queryES: "ThermoPro TP17 Doble Sonda",
    queryUS: "ThermoPro TP17 Dual Probe Thermometer",
    reviewSlug: "mejores-termometros-para-leche-y-queseria",
    icon: "🌡️",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [searches, setSearches] = useState<Record<string, AmazonLiveItem[]>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let active = true;
    fetchAmazonBundle({
      country: "ES",
      searchQueries: STAR_EQUIPMENT.map((item) => item.queryES),
    }).then((res) => {
      if (!active || !res.live) return;
      setSearches(res.searches);
    });
    return () => {
      active = false;
    };
  }, [region]);

  const anyFetchedAt =
    region === "ES"
      ? STAR_EQUIPMENT.map((item) => searches[item.queryES]?.[0]?.fetched_at).find(Boolean)
      : null;
  const formattedFetchedAt = formatAmazonFetchedAt(anyFetchedAt);

  return (
    <section
      id="equipamiento-estrella"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Escaparate en Vivo · Amazon {region === "ES" ? "España" : "USA / Latam"}
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Equipamiento estrella del obrador.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Los cuatro equipos más consultados por nuestra comunidad para controlar temperatura,
              pH, cuajado fresco y cava de maduración con compra verificada en Amazon.
            </p>
          </div>
          <Link href="/categoria/termometros-medidores-ph/" className="more">
            Ver comparativas de precisión
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_EQUIPMENT.map((item) => {
            const hits = region === "ES" ? searches[item.queryES] || [] : [];
            const live = hits[0] || null;
            const liveImg =
              region === "ES" ? live?.image_large_url || live?.image_medium_url || null : null;
            const livePrice = region === "ES" ? live?.price_display || null : null;
            const liveListPrice = region === "ES" ? live?.list_price_display || null : null;
            const liveSavings = region === "ES" ? live?.savings_percentage ?? null : null;
            const isOutOfStock = region === "ES" && Boolean(live?.is_out_of_stock);
            const fallbackAlt = isOutOfStock
              ? hits.find((h) => h.in_stock && !h.is_out_of_stock && h.asin !== live?.asin) || null
              : null;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f6eee9] p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:bg-white hover:shadow-xl"
              >
                <div>
                  {/* White-framed HD photo (when ES live image available) or clean fallback */}
                  {liveImg && !failedImages[item.id] ? (
                    <a
                      href={live?.detail_page_url || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mb-4 flex h-44 w-full items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-4"
                    >
                      <img
                        src={liveImg}
                        alt={item.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    </a>
                  ) : (
                    <div className="mb-4 flex h-32 w-full flex-col items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white px-4 text-center">
                      <span className="text-3xl" aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7a4a00]">
                        {item.category}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {item.badge}
                    </span>
                    {livePrice && live?.in_stock && !isOutOfStock && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                    {isOutOfStock && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-lg font-black leading-snug text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
                    {item.highlight}
                  </p>

                  {/* Strict Hybrid Mode: live EUR price ONLY when ES + live price_display */}
                  {livePrice && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-xl font-black text-[#100d0c]">
                        {livePrice}
                      </span>
                      {liveListPrice && liveListPrice !== livePrice && (
                        <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                          {liveListPrice}
                        </span>
                      )}
                      {liveSavings !== null && liveSavings > 0 && (
                        <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                          -{liveSavings}%
                        </span>
                      )}
                    </div>
                  )}

                  {isOutOfStock && fallbackAlt && (
                    <a
                      href={
                        fallbackAlt.detail_page_url ||
                        `https://www.amazon.es/dp/${fallbackAlt.asin}?tag=charlielingan-21`
                      }
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-2.5 block rounded-xl border border-amber-300 bg-amber-50 p-2 text-[11px] font-bold text-amber-950 hover:border-[#c8101a]"
                    >
                      Alternativa en stock: {(fallbackAlt.title || fallbackAlt.asin).slice(0, 48)}
                      {fallbackAlt.price_display ? ` (${fallbackAlt.price_display})` : ""} →
                    </a>
                  )}
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    directUrlES={region === "ES" ? live?.detail_page_url : null}
                    regionOverride={region}
                    compact
                    className="w-full"
                    label={region === "ES" ? "Ver en Amazon.es" : "Ver en Amazon.com"}
                  />
                  <Link
                    href={`/${item.reviewSlug}/`}
                    className="block text-center text-xs font-black text-[#0a2a9c] hover:text-[#c8101a]"
                  >
                    Leer análisis técnico →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {formattedFetchedAt && (
          <p className="mt-5 text-[11px] font-medium text-[#100d0c]/55">
            Precios y disponibilidad de Amazon España actualizados el {formattedFetchedAt}. Sujetos
            a cambio en Amazon.es.
          </p>
        )}
      </div>
    </section>
  );
}
