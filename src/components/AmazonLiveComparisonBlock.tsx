"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  id?: string;
  heading: string;
  products: ArticleProduct[];
}

export default function AmazonLiveComparisonBlock({
  id = "modelos-analizados",
  heading,
  products,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [itemsByAsin, setItemsByAsin] = useState<Record<string, AmazonLiveItem>>({});
  const [searchesByQuery, setSearchesByQuery] = useState<Record<string, AmazonLiveItem[]>>({});
  const [primaryVariations, setPrimaryVariations] = useState<AmazonLiveVariation[]>([]);
  const [primaryDimensions, setPrimaryDimensions] = useState<string[]>([]);
  const [primaryVarTargetKey, setPrimaryVarTargetKey] = useState<string | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const queryFingerprint = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES || ""}`).join(";;"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) return;
    let active = true;

    const asins = products.map((p) => p.asinES || "").filter(Boolean);
    const searchQueries = products.map((p) => p.queryES || "").filter(Boolean);
    const firstAsin = products[0]?.asinES || undefined;

    fetchAmazonBundle({
      country: "ES",
      asins,
      searchQueries,
      variationAsin: firstAsin,
    }).then(async (res) => {
      if (!active || !res.live) return;
      setItemsByAsin(res.items);
      setSearchesByQuery(res.searches);

      if (res.variations.length > 1) {
        setPrimaryVariations(res.variations);
        setPrimaryDimensions(res.dimensions);
        setPrimaryVarTargetKey(products[0]?.name || null);
      } else if (!firstAsin && products[0]?.queryES) {
        const firstHit = (res.searches[products[0].queryES] || [])[0];
        if (firstHit?.asin) {
          const vRes = await fetchAmazonVariations(firstHit.asin, "ES");
          if (active && vRes.variations.length > 1) {
            setPrimaryVariations(vRes.variations);
            setPrimaryDimensions(vRes.dimensions);
            setPrimaryVarTargetKey(products[0].name);
          }
        }
      }
    });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, queryFingerprint]);

  const resolvedRows = useMemo(() => {
    return products.map((prod) => {
      const byAsin = prod.asinES ? itemsByAsin[prod.asinES.toUpperCase()] : undefined;
      const searchHits = prod.queryES ? searchesByQuery[prod.queryES] || [] : [];
      const liveItem = region === "ES" ? byAsin || searchHits[0] || null : null;
      const alternatives =
        region === "ES"
          ? searchHits
              .filter(
                (item) => item.in_stock && !item.is_out_of_stock && item.asin !== liveItem?.asin
              )
              .slice(0, 3)
          : [];
      const variations =
        region === "ES" && primaryVarTargetKey === prod.name ? primaryVariations : [];
      const variationDimensions =
        region === "ES" && primaryVarTargetKey === prod.name ? primaryDimensions : [];
      return {
        product: prod,
        liveItem,
        alternatives,
        variations,
        variationDimensions,
      };
    });
  }, [
    products,
    itemsByAsin,
    searchesByQuery,
    region,
    primaryVarTargetKey,
    primaryVariations,
    primaryDimensions,
  ]);

  const hasAnyLivePriceES =
    region === "ES" && resolvedRows.some((r) => Boolean(r.liveItem?.price_display));

  const latestFetchedAt = useMemo(() => {
    if (!hasAnyLivePriceES) return null;
    const first = resolvedRows.find((r) => r.liveItem?.fetched_at)?.liveItem?.fetched_at;
    return formatAmazonFetchedAt(first);
  }, [hasAnyLivePriceES, resolvedRows]);

  if (!products || products.length === 0) return null;

  return (
    <section id={id} className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
            {heading}
          </h2>
          <p className="text-xs font-semibold text-[#100d0c]/65">
            {region === "ES"
              ? "Tienda activa: Amazon España (EUR)"
              : "Tienda activa: Amazon USA / Latam (USD)"}
          </p>
        </div>

        {/* Toggle Tarjetas / Tabla Comparativa */}
        {products.length > 1 && (
          <div
            role="tablist"
            aria-label="Cambiar vista de productos"
            className="inline-flex items-center rounded-full border border-[#100d0c]/15 bg-white p-1 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-black transition-colors ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-black transition-colors ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {resolvedRows.map((row, idx) => (
            <AmazonProductCard
              key={row.product.name}
              product={row.product}
              index={idx}
              region={region}
              liveItem={row.liveItem}
              alternatives={row.alternatives}
              variations={row.variations}
              variationDimensions={row.variationDimensions}
              managedByParent
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/14 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="bg-[#100d0c] text-[#ece0d8]">
              <tr>
                <th className="px-4 py-3.5 font-mono text-xs uppercase">Modelo</th>
                <th className="px-4 py-3.5 font-mono text-xs uppercase">Ideal para</th>
                <th className="px-4 py-3.5 font-mono text-xs uppercase">Especificaciones</th>
                {hasAnyLivePriceES && (
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Precio (Amazon.es)</th>
                )}
                <th className="px-4 py-3.5 text-right font-mono text-xs uppercase">Disponibilidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#100d0c]/10">
              {resolvedRows.map(({ product, liveItem }, idx) => {
                const thumb =
                  region === "ES"
                    ? liveItem?.image_medium_url || liveItem?.image_large_url || null
                    : null;
                const livePrice = region === "ES" ? liveItem?.price_display || null : null;
                const liveListPrice =
                  region === "ES" ? liveItem?.list_price_display || null : null;
                const liveSavings =
                  region === "ES" ? liveItem?.savings_percentage ?? null : null;

                return (
                  <tr key={product.name} className="transition-colors hover:bg-[#f6eee9]/65">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {thumb && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1">
                            <img
                              src={thumb}
                              alt={product.name}
                              loading="lazy"
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#c8101a]">
                              #{idx + 1}
                            </span>
                            {product.badge && (
                              <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                                {product.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-black text-[#100d0c]">{product.name}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-xs leading-relaxed text-[#100d0c]/80">
                      {product.bestFor}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {(product.keySpecs || []).slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="rounded-lg bg-[#f6eee9] px-2 py-1 font-mono text-[11px] font-bold text-[#100d0c]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>

                    {hasAnyLivePriceES && (
                      <td className="px-4 py-4">
                        {livePrice ? (
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-baseline gap-1.5">
                              <span className="font-mono text-sm font-black text-[#100d0c]">
                                {livePrice}
                              </span>
                              {liveListPrice && liveListPrice !== livePrice && (
                                <span className="font-mono text-[11px] text-[#100d0c]/45 line-through">
                                  {liveListPrice}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1">
                              {liveSavings !== null && liveSavings > 0 && (
                                <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                                  -{liveSavings}%
                                </span>
                              )}
                              {liveItem?.is_out_of_stock ? (
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                                  Sin stock
                                </span>
                              ) : liveItem?.in_stock ? (
                                <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                                  ✓ En stock
                                </span>
                              ) : null}
                            </div>
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-[#100d0c]/55">—</span>
                        )}
                      </td>
                    )}

                    <td className="px-4 py-4 text-right">
                      <AmazonButton
                        queryES={product.queryES}
                        queryUS={product.queryUS}
                        asinES={liveItem?.asin || product.asinES}
                        asinUS={product.asinUS}
                        directUrlES={region === "ES" ? liveItem?.detail_page_url : null}
                        regionOverride={region}
                        compact
                        label="Ver oferta"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {hasAnyLivePriceES && latestFetchedAt && (
        <p className="text-[11px] font-medium text-[#100d0c]/60">
          Precios y disponibilidad de Amazon España actualizados el {latestFetchedAt}. Sujetos a
          variación en el momento de la compra.
        </p>
      )}
    </section>
  );
}
