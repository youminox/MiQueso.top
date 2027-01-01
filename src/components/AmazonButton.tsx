"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonAffiliateUrl,
  detectUserAmazonRegion,
  getRegionLabel,
  REGION_EVENT,
  type AmazonLinkInput,
  type AmazonRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkInput {
  label?: string;
  compact?: boolean;
  className?: string;
  directUrlES?: string | null;
  regionOverride?: AmazonRegion;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  compact = false,
  className = "",
  directUrlES,
  regionOverride,
}: AmazonButtonProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setDetectedRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const region = regionOverride || detectedRegion;
  const href =
    region === "ES" && directUrlES
      ? directUrlES
      : buildAmazonAffiliateUrl({ queryES, queryUS, asinES, asinUS }, region);

  const defaultLabel =
    region === "ES" ? "Ver en Amazon España" : "Ver en Amazon USA / Latam";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      title={`Abrir en ${getRegionLabel(region)}`}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#c8101a] font-black text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#a90c15] ${
        compact ? "px-4 py-2 text-xs" : "min-h-[48px] px-6 py-3 text-sm sm:text-base"
      } ${className}`}
    >
      <span>{label || defaultLabel}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}
