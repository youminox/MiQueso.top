"use client";

import { AMAZON_TAG_ES, type AmazonRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MEMORY_TTL_MS = 15 * 60 * 1000;
const MAX_SEARCH_QUERIES_PER_CALL = 6;
const MAX_ASINS_PER_CALL = 10;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonRegion;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  ok: boolean;
  live: boolean;
  country: AmazonRegion;
  partner_tag: string;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inFlight = new Map<string, Promise<AmazonBundleResult>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const hit = map.get(key);
  if (!hit) return undefined;
  if (hit.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return hit.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + MEMORY_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  if (arr.length === 0) return [];
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

function emptyBundle(
  country: AmazonRegion,
  partnerTag: string,
  reason?: string
): AmazonBundleResult {
  return {
    ok: true,
    live: false,
    country,
    partner_tag: partnerTag,
    reason,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };
}

async function postBundleChunk(payload: {
  country: "ES";
  partner_tag: string;
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
}): Promise<AmazonBundleResult> {
  const key = JSON.stringify(payload);
  const existing = inFlight.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResult> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "bundle", ...payload }),
        signal: controller.signal,
      });
      if (!res.ok) {
        return emptyBundle("ES", payload.partner_tag, `http_${res.status}`);
      }
      const data = (await res.json()) as Partial<AmazonBundleResult>;
      return {
        ok: Boolean(data.ok),
        live: Boolean(data.live),
        country: "ES",
        partner_tag: data.partner_tag || payload.partner_tag,
        reason: data.reason,
        items: (data.items && typeof data.items === "object" ? data.items : {}) as Record<
          string,
          AmazonLiveItem
        >,
        searches: (data.searches && typeof data.searches === "object"
          ? data.searches
          : {}) as Record<string, AmazonLiveItem[]>,
        dimensions: Array.isArray(data.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data.variations) ? data.variations : [],
      };
    } catch {
      return emptyBundle("ES", payload.partner_tag, "network_error");
    } finally {
      clearTimeout(timer);
      inFlight.delete(key);
    }
  })();

  inFlight.set(key, promise);
  return promise;
}

export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const country: AmazonRegion = req.country === "US" ? "US" : "ES";
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;

  // Strict Hybrid Mode: Creators API live data is exclusively ES.
  if (country !== "ES") {
    return emptyBundle(country, partnerTag, "us_hybrid_mode");
  }

  const uniqueAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );

  const uniqueQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );

  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of uniqueAsins) {
    const cached = getCached(itemCache, `${partnerTag}:${asin}`);
    if (cached !== undefined) {
      if (cached) items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of uniqueQueries) {
    const cached = getCached(searchCache, `${partnerTag}:${q.toLowerCase()}`);
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVar = false;
  if (cleanVarAsin) {
    const cachedVar = getCached(variationCache, `${partnerTag}:${cleanVarAsin}`);
    if (cachedVar !== undefined) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVar = true;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCH_QUERIES_PER_CALL);
  const totalCalls = Math.max(asinChunks.length, queryChunks.length, needVar ? 1 : 0);

  let lastReason: string | undefined;

  if (totalCalls > 0) {
    const calls: Promise<AmazonBundleResult>[] = [];
    for (let i = 0; i < totalCalls; i++) {
      calls.push(
        postBundleChunk({
          country: "ES",
          partner_tag: partnerTag,
          asins: asinChunks[i] || [],
          search_queries: queryChunks[i] || [],
          variation_asin: i === 0 && needVar ? cleanVarAsin : undefined,
        })
      );
    }

    const responses = await Promise.all(calls);
    for (let i = 0; i < responses.length; i++) {
      const r = responses[i];
      if (r.reason && !lastReason) lastReason = r.reason;

      const requestedAsins = asinChunks[i] || [];
      for (const a of requestedAsins) {
        const hit = r.items[a] || null;
        if (hit) items[a] = hit;
        // Cache successful lookups and non-transient misses
        if (hit || r.reason !== "network_error") {
          setCached(itemCache, `${partnerTag}:${a}`, hit);
        }
      }

      const requestedQueries = queryChunks[i] || [];
      for (const q of requestedQueries) {
        const arr = Array.isArray(r.searches[q]) ? r.searches[q] : [];
        searches[q] = arr;
        if (arr.length > 0 || r.reason !== "network_error") {
          setCached(searchCache, `${partnerTag}:${q.toLowerCase()}`, arr);
        }
      }

      if (i === 0 && needVar && cleanVarAsin) {
        dimensions = r.dimensions;
        variations = r.variations;
        if (r.variations.length > 0 || r.reason !== "network_error") {
          setCached(variationCache, `${partnerTag}:${cleanVarAsin}`, {
            dimensions: r.dimensions,
            variations: r.variations,
          });
        }
      }
    }
  }

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    ok: true,
    live: hasLive,
    country: "ES",
    partner_tag: partnerTag,
    reason: hasLive ? undefined : lastReason,
    items,
    searches,
    dimensions,
    variations,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  country: AmazonRegion = "ES"
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const clean = String(asin || "").trim().toUpperCase();
  if (country !== "ES" || !ASIN_RE.test(clean)) {
    return { dimensions: [], variations: [] };
  }
  const res = await fetchAmazonBundle({
    country: "ES",
    variationAsin: clean,
  });
  return { dimensions: res.dimensions, variations: res.variations };
}

export async function fetchAmazonAlternatives(
  query: string,
  excludeAsin?: string,
  country: AmazonRegion = "ES"
): Promise<AmazonLiveItem[]> {
  if (country !== "ES" || !query.trim()) return [];
  const res = await fetchAmazonBundle({
    country: "ES",
    searchQueries: [query.trim()],
  });
  const list = res.searches[query.trim()] || [];
  return list
    .filter((item) => item.in_stock && !item.is_out_of_stock && item.asin !== excludeAsin)
    .slice(0, 3);
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return iso.slice(0, 16).replace("T", " ");
  }
}
