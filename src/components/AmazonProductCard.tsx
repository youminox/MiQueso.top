"use client";

import { useEffect, useMemo, useState } from "react";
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
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index: number;
  region?: AmazonRegion;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonLiveVariation[];
  variationDimensions?: string[];
  managedByParent?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem: liveItemProp,
  alternatives: alternativesProp,
  variations: variationsProp,
  variationDimensions: variationDimensionsProp,
  managedByParent = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");
  const [selfLiveItem, setSelfLiveItem] = useState<AmazonLiveItem | null>(null);
  const [selfAlternatives, setSelfAlternatives] = useState<AmazonLiveItem[]>([]);
  const [selfVariations, setSelfVariations] = useState<AmazonLiveVariation[]>([]);
  const [selfDimensions, setSelfDimensions] = useState<string[]>([]);
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const region = regionProp || detectedRegion;

  useEffect(() => {
    if (regionProp) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setDetectedRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionProp]);

  useEffect(() => {
    if (managedByParent || region !== "ES") return;
    let active = true;
    fetchAmazonBundle({
      country: "ES",
      asins: product.asinES ? [product.asinES] : [],
      searchQueries: product.queryES ? [product.queryES] : [],
      variationAsin: product.asinES || undefined,
    }).then((res) => {
      if (!active || !res.live) return;
      const byAsin = product.asinES ? res.items[product.asinES.toUpperCase()] : undefined;
      const searchHits = product.queryES ? res.searches[product.queryES] || [] : [];
      const primary = byAsin || searchHits[0] || null;
      setSelfLiveItem(primary);
      setSelfAlternatives(
        searchHits
          .filter((item) => item.in_stock && !item.is_out_of_stock && item.asin !== primary?.asin)
          .slice(0, 3)
      );
      setSelfVariations(res.variations || []);
      setSelfDimensions(res.dimensions || []);
    });
    return () => {
      active = false;
    };
  }, [managedByParent, region, product.asinES, product.queryES]);

  const liveItem = managedByParent ? liveItemProp || null : selfLiveItem;
  const alternatives = managedByParent ? alternativesProp || [] : selfAlternatives;
  const variations = managedByParent ? variationsProp || [] : selfVariations;
  const variationDimensions = managedByParent ? variationDimensionsProp || [] : selfDimensions;

  const activeVariation = useMemo(() => {
    if (!selectedVariationAsin || variations.length === 0) return null;
    return variations.find((v) => v.asin === selectedVariationAsin) || null;
  }, [selectedVariationAsin, variations]);

  // Strict Hybrid Mode: only ES + live data may show price/stock/photo/variations
  const isLiveES = region === "ES" && Boolean(liveItem);
  const displayPrice = isLiveES
    ? activeVariation?.price_display || liveItem?.price_display || null
    : null;
  const displayListPrice = isLiveES
    ? activeVariation?.list_price_display || liveItem?.list_price_display || null
    : null;
  const displaySavingsPct = isLiveES
    ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const displayInStock = isLiveES
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const displayOutOfStock = isLiveES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const displayImageUrl = isLiveES
    ? activeVariation?.image_url || liveItem?.image_large_url || liveItem?.image_medium_url || null
    : null;
  const displayDirectUrlES = isLiveES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const formattedFetchedAt = isLiveES ? formatAmazonFetchedAt(liveItem?.fetched_at) : null;

  useEffect(() => {
    setImgFailed(false);
  }, [displayImageUrl]);

  const showLivePriceBlock = Boolean(isLiveES && displayPrice);
  const showVariations = Boolean(isLiveES && variations.length > 1);
  const showOutOfStockAlert = Boolean(isLiveES && displayOutOfStock);

  return (
    <div className="rounded-[1.75rem] border border-[#100d0c]/14 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8">
      <div className="flex flex-col gap-5 border-b border-[#100d0c]/10 pb-5 sm:flex-row sm:items-start">
        {/* White-framed HD Product Photo (live ES) or clean editorial fallback */}
        {displayImageUrl && !imgFailed ? (
          <a
            href={displayDirectUrlES || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-36 w-full shrink-0 items-center justify-center rounded-2xl border border-[#100d0c]/12 bg-white p-3 shadow-xs transition-transform hover:scale-[1.02] sm:h-40 sm:w-40"
          >
            <img
              src={displayImageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain"
            />
          </a>
        ) : (
          <div
            aria-hidden="true"
            className="flex h-28 w-full shrink-0 flex-col items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] px-3 text-center sm:h-36 sm:w-36"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-black text-[#ece0d8]">
              #{index + 1}
            </span>
            <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7a4a00]">
              {product.category || "Selección Obrador"}
            </span>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#100d0c] px-2.5 font-mono text-xs font-bold text-[#ece0d8]">
                #{index + 1}
              </span>
              {product.badge && (
                <span className="rounded-full bg-[#c8101a]/12 px-3 py-0.5 font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                  {product.badge}
                </span>
              )}
              {showLivePriceBlock && displayInStock && !displayOutOfStock && (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                  ✓ En stock
                </span>
              )}
            </div>

            <h3 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
              {product.name}
            </h3>
            <p className="text-sm font-bold text-[#7a4a00]">Ideal para: {product.bestFor}</p>

            {/* Strict Hybrid Mode: EUR Live Price + Strikethrough + Green -% Badge ONLY in ES live */}
            {showLivePriceBlock && (
              <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
                <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                  {displayPrice}
                </span>
                {displayListPrice && displayListPrice !== displayPrice && (
                  <span className="text-sm font-semibold text-[#100d0c]/45 line-through">
                    {displayListPrice}
                  </span>
                )}
                {displaySavingsPct !== null && displaySavingsPct > 0 && (
                  <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-black text-white">
                    -{displaySavingsPct}%
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <AmazonButton
              queryES={product.queryES}
              queryUS={product.queryUS}
              asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
              asinUS={product.asinUS}
              directUrlES={displayDirectUrlES}
              regionOverride={region}
            />
          </div>
        </div>
      </div>

      {/* Interactive GetVariations Selector (only when variations.length > 1 in ES live) */}
      {showVariations && (
        <div className="mt-4 rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9]/70 p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
            {variationDimensions.length > 0
              ? `Versiones disponibles (${variationDimensions.join(" / ")})`
              : "Formatos / Versiones disponibles en Amazon España"}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {variations.map((v) => {
              const isSelected = (selectedVariationAsin || liveItem?.asin) === v.asin;
              return (
                <button
                  key={v.asin}
                  type="button"
                  onClick={() => setSelectedVariationAsin(v.asin)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                    isSelected
                      ? "border-[#c8101a] bg-[#c8101a] text-white shadow-xs"
                      : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                  } ${v.is_out_of_stock ? "opacity-60 line-through" : ""}`}
                >
                  <span>{v.label}</span>
                  {v.price_display && !v.is_out_of_stock ? (
                    <span className="ml-1.5 font-mono opacity-90">{v.price_display}</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Out-of-stock amber alert + automatic in-stock SearchItems alternatives */}
      {showOutOfStockAlert && (
        <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          <p className="text-xs font-black uppercase tracking-wide text-amber-900">
            ⚠ Temporalmente sin stock en Amazon España
          </p>
          <p className="mt-1 text-xs leading-relaxed text-amber-900/85">
            Este modelo figura agotado ahora mismo en Amazon.es. Puedes comprobar vendedores
            externos o revisar estas alternativas en stock:
          </p>
          {alternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {alternatives.slice(0, 2).map((alt) => (
                <a
                  key={alt.asin}
                  href={
                    alt.detail_page_url ||
                    `https://www.amazon.es/dp/${alt.asin}?tag=${alt.partner_tag || "charlielingan-21"}`
                  }
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-amber-900/15 bg-white p-2.5 transition-all hover:border-[#c8101a]"
                >
                  {(alt.image_medium_url || alt.image_large_url) && (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1">
                      <img
                        src={alt.image_medium_url || alt.image_large_url || ""}
                        alt={alt.title || "Alternativa en stock"}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-bold text-[#100d0c]">
                      {alt.title || alt.asin}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {alt.price_display && (
                        <span className="font-mono text-xs font-black text-[#c8101a]">
                          {alt.price_display}
                        </span>
                      )}
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-xl border border-[#100d0c]/12 bg-[#f6eee9] px-3 py-1.5 font-mono text-xs font-bold text-[#100d0c]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <p className="mt-5 text-[16px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/15 bg-emerald-50/70 p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro) => (
              <li key={pro} className="flex items-start gap-2">
                <span className="font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-rose-900/15 bg-rose-50/60 p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-rose-900">
            Aspectos a mejorar
          </p>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con) => (
              <li key={con} className="flex items-start gap-2">
                <span className="font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs font-semibold text-[#100d0c]/60">
          {showLivePriceBlock && formattedFetchedAt
            ? `Precio y disponibilidad en Amazon España actualizados el ${formattedFetchedAt} (sujetos a cambio).`
            : region === "ES"
              ? "Consulta disponibilidad y precio actualizado en Amazon España."
              : "Consulta disponibilidad y precio actualizado en Amazon USA / Latam."}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          directUrlES={displayDirectUrlES}
          regionOverride={region}
          compact
          label={region === "ES" ? "Consultar en Amazon.es" : "Consultar en Amazon.com"}
        />
      </div>
    </div>
  );
}
