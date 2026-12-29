"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  calculateCheeseBatch,
  CHEESE_VARIETIES,
  CURRENCIES,
  MILK_PRESETS,
} from "@/lib/cheese-calculator-data";
import { CALCULATOR_PRESET_EVENT } from "@/lib/chat-constants";

function fmtMoney(val: number, symbol: string, code: string): string {
  const digits = code === "COP" || code === "ARS" ? 0 : 2;
  return `${symbol}${val.toLocaleString("es-ES", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export default function CheeseYieldCostCalculator({
  publishedSlugs = [],
  standalone = false,
}: {
  publishedSlugs?: string[];
  standalone?: boolean;
}) {
  const [varietyId, setVarietyId] = useState<string>("manchego-semicurado");
  const [milkId, setMilkId] = useState<string>("oveja");
  const [currencyCode, setCurrencyCode] = useState<string>("EUR");
  const [liters, setLiters] = useState<number>(20);
  const [fatPct, setFatPct] = useState<number>(6.8);
  const [proteinPct, setProteinPct] = useState<number>(5.6);
  const [shrinkagePct, setShrinkagePct] = useState<number>(16);
  const [moldSizeKg, setMoldSizeKg] = useState<number>(1.0);
  const [milkPrice, setMilkPrice] = useState<number>(2.1);
  const [inputsCost, setInputsCost] = useState<number>(2.4);
  const [energyPackagingCost, setEnergyPackagingCost] = useState<number>(3.5);
  const [laborCost, setLaborCost] = useState<number>(0);
  const [directMarginPct, setDirectMarginPct] = useState<number>(48);
  const [wholesaleMarginPct, setWholesaleMarginPct] = useState<number>(30);

  const selectedVariety = useMemo(
    () => CHEESE_VARIETIES.find((v) => v.id === varietyId) || CHEESE_VARIETIES[0],
    [varietyId]
  );

  const selectedCurrency = useMemo(
    () => CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0],
    [currencyCode]
  );

  const applyVariety = (nextId: string) => {
    const v = CHEESE_VARIETIES.find((item) => item.id === nextId);
    if (!v) return;
    setVarietyId(v.id);
    setShrinkagePct(v.defaultShrinkagePct);
    setMoldSizeKg(v.recommendedMoldKg);
    const m = MILK_PRESETS.find((mp) => mp.id === v.defaultMilkId);
    if (m) {
      setMilkId(m.id);
      setFatPct(m.fatPct);
      setProteinPct(m.proteinPct);
      if (currencyCode === "EUR") setMilkPrice(m.defaultPriceEur);
    }
  };

  const applyMilk = (nextMilkId: string) => {
    const m = MILK_PRESETS.find((mp) => mp.id === nextMilkId);
    if (!m) return;
    setMilkId(m.id);
    setFatPct(m.fatPct);
    setProteinPct(m.proteinPct);
    if (currencyCode === "EUR") setMilkPrice(m.defaultPriceEur);
  };

  const applyCurrency = (nextCode: string) => {
    const cur = CURRENCIES.find((c) => c.code === nextCode);
    if (!cur) return;
    setCurrencyCode(cur.code);
    setMilkPrice(cur.defaultMilkPrice);
    setInputsCost(Number(((cur.defaultInputsPer10L * liters) / 10).toFixed(2)));
    setEnergyPackagingCost(Number(((cur.defaultInputsPer10L * 1.4 * liters) / 10).toFixed(2)));
  };

  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ varietyId?: string; milkId?: string }>).detail;
      if (detail?.varietyId) applyVariety(detail.varietyId);
      if (detail?.milkId) applyMilk(detail.milkId);
    };
    window.addEventListener(CALCULATOR_PRESET_EVENT, handler);
    return () => window.removeEventListener(CALCULATOR_PRESET_EVENT, handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currencyCode]);

  const result = useMemo(
    () =>
      calculateCheeseBatch({
        liters,
        fatPct,
        proteinPct,
        moistureFactor: selectedVariety.moistureFactor,
        shrinkagePct,
        moldSizeKg,
        milkPricePerLiter: milkPrice,
        inputsCostBatch: inputsCost,
        energyPackagingCost,
        laborCostBatch: laborCost,
        directMarginPct,
        wholesaleMarginPct,
      }),
    [
      liters,
      fatPct,
      proteinPct,
      selectedVariety.moistureFactor,
      shrinkagePct,
      moldSizeKg,
      milkPrice,
      inputsCost,
      energyPackagingCost,
      laborCost,
      directMarginPct,
      wholesaleMarginPct,
    ]
  );

  const guideIsActive = publishedSlugs.includes(selectedVariety.guideSlug);

  return (
    <section
      id="calculadora"
      className={`relative z-10 scroll-mt-24 ${
        standalone ? "pb-20 pt-6" : "border-t border-[#100d0c]/12 bg-[#f6eee9] py-16 sm:py-24"
      }`}
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Calculadora Quesera Profesional · Fórmula Van Slyke + Escandallo
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
            Rendimiento, costos y precio de venta.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
            Calcula cuántos kilos de queso obtendrás según tu tipo de leche, variedad y merma de
            maduración, el costo exacto por kilogramo y el precio de venta rentable para tu
            obrador o cocina artesanal.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Panel: Inputs */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/14 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/70">
                  1. Variedad de Queso (18 estilos)
                </span>
                <select
                  value={varietyId}
                  onChange={(e) => applyVariety(e.target.value)}
                  className="w-full rounded-xl border border-[#100d0c]/20 bg-[#f6eee9] px-3.5 py-3 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
                >
                  {CHEESE_VARIETIES.map((v) => (
                    <option key={v.id} value={v.id}>
                      [{v.family}] {v.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/70">
                  2. Tipo de Leche
                </span>
                <select
                  value={milkId}
                  onChange={(e) => applyMilk(e.target.value)}
                  className="w-full rounded-xl border border-[#100d0c]/20 bg-[#f6eee9] px-3.5 py-3 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
                >
                  {MILK_PRESETS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Liters & Mold Size */}
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/70">
                  Litros de Leche (L)
                </span>
                <input
                  type="number"
                  min={2}
                  max={2000}
                  step={1}
                  value={liters}
                  onChange={(e) => setLiters(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-xl border border-[#100d0c]/20 bg-white px-3.5 py-2.5 font-mono text-base font-black text-[#100d0c]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/70">
                  Tamaño de Pieza / Molde
                </span>
                <select
                  value={moldSizeKg}
                  onChange={(e) => setMoldSizeKg(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#100d0c]/20 bg-white px-3.5 py-2.5 font-mono text-sm font-black text-[#100d0c]"
                >
                  <option value={0.25}>250 g (Mini / Cabra)</option>
                  <option value={0.5}>500 g (Fresco / Camembert)</option>
                  <option value={1}>1,0 kg (Estándar)</option>
                  <option value={2}>2,0 kg (Manchego / Gouda)</option>
                  <option value={3}>3,0 kg (Obrador Curado)</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/70">
                  Moneda
                </span>
                <select
                  value={currencyCode}
                  onChange={(e) => applyCurrency(e.target.value)}
                  className="w-full rounded-xl border border-[#100d0c]/20 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Fat / Protein / Shrinkage sliders */}
            <div className="grid gap-5 rounded-2xl bg-[#f6eee9] p-4 sm:grid-cols-3">
              <label className="block space-y-1">
                <div className="flex justify-between font-mono text-xs font-bold">
                  <span>Grasa Leche</span>
                  <span className="text-[#c8101a]">{fatPct.toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min={2.5}
                  max={9.0}
                  step={0.1}
                  value={fatPct}
                  onChange={(e) => setFatPct(Number(e.target.value))}
                  className="w-full accent-[#c8101a]"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between font-mono text-xs font-bold">
                  <span>Proteína Leche</span>
                  <span className="text-[#0a2a9c]">{proteinPct.toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min={2.6}
                  max={6.5}
                  step={0.1}
                  value={proteinPct}
                  onChange={(e) => setProteinPct(Number(e.target.value))}
                  className="w-full accent-[#0a2a9c]"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between font-mono text-xs font-bold">
                  <span>Merma Maduración</span>
                  <span className="text-[#7a4a00]">{shrinkagePct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={35}
                  step={1}
                  value={shrinkagePct}
                  onChange={(e) => setShrinkagePct(Number(e.target.value))}
                  className="w-full accent-[#7a4a00]"
                />
              </label>
            </div>

            {/* Costs Grid */}
            <div className="space-y-3 border-t border-[#100d0c]/10 pt-5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
                3. Escandallo de Costos del Lote ({selectedCurrency.code})
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#100d0c]/75">
                    Leche ({selectedCurrency.symbol}/L)
                  </span>
                  <input
                    type="number"
                    min={0}
                    step="0.05"
                    value={milkPrice}
                    onChange={(e) => setMilkPrice(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#100d0c]/18 px-3 py-2 font-mono text-sm font-bold"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#100d0c]/75">
                    Cuajo, Fermento y Sal
                  </span>
                  <input
                    type="number"
                    min={0}
                    step="0.1"
                    value={inputsCost}
                    onChange={(e) => setInputsCost(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#100d0c]/18 px-3 py-2 font-mono text-sm font-bold"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#100d0c]/75">
                    Gas, Luz, Cera/Envase
                  </span>
                  <input
                    type="number"
                    min={0}
                    step="0.1"
                    value={energyPackagingCost}
                    onChange={(e) =>
                      setEnergyPackagingCost(Math.max(0, Number(e.target.value) || 0))
                    }
                    className="w-full rounded-xl border border-[#100d0c]/18 px-3 py-2 font-mono text-sm font-bold"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#100d0c]/75">Mano de Obra (Opc.)</span>
                  <input
                    type="number"
                    min={0}
                    step="1"
                    value={laborCost}
                    onChange={(e) => setLaborCost(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-[#100d0c]/18 px-3 py-2 font-mono text-sm font-bold"
                  />
                </label>
              </div>
            </div>

            {/* Margins */}
            <div className="grid gap-4 border-t border-[#100d0c]/10 pt-4 sm:grid-cols-2">
              <label className="block space-y-1">
                <div className="flex justify-between font-mono text-xs font-bold">
                  <span>Margen Venta Directa (PVP)</span>
                  <span className="text-[#c8101a]">{directMarginPct}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={75}
                  step={1}
                  value={directMarginPct}
                  onChange={(e) => setDirectMarginPct(Number(e.target.value))}
                  className="w-full accent-[#c8101a]"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between font-mono text-xs font-bold">
                  <span>Margen Mayorista / Tiendas</span>
                  <span className="text-[#0a2a9c]">{wholesaleMarginPct}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={60}
                  step={1}
                  value={wholesaleMarginPct}
                  onChange={(e) => setWholesaleMarginPct(Number(e.target.value))}
                  className="w-full accent-[#0a2a9c]"
                />
              </label>
            </div>
          </div>

          {/* Right Panel: Real-Time KPI Output + Contextual Equipment */}
          <div className="flex flex-col justify-between gap-6 rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] p-6 text-[#ece0d8] shadow-2xl sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                    Resultado del Lote ({liters} L)
                  </p>
                  <p className="mt-1 text-xl font-black text-white">{selectedVariety.name}</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-bold text-[#ece0d8]">
                  pH {selectedVariety.targetPh}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                    Peso Neto Vendible
                  </p>
                  <p className="mt-1 text-3xl font-black text-white">
                    {result.finalWeightKg.toFixed(2)} kg
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#ece0d8]/70">
                    Fresco: {result.freshWeightKg.toFixed(2)} kg · ~{result.wheelsCount} piezas
                  </p>
                </div>

                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                    Rendimiento Real
                  </p>
                  <p className="mt-1 text-3xl font-black text-[#f4cf7a]">
                    {result.finalYieldPct.toFixed(1)}%
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#ece0d8]/70">
                    {result.litersPerKgFinal.toFixed(1)} L de leche / 1 kg
                  </p>
                </div>

                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                    Costo Real por Kg
                  </p>
                  <p className="mt-1 text-2xl font-black text-white">
                    {fmtMoney(result.costPerKg, selectedCurrency.symbol, selectedCurrency.code)}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#ece0d8]/70">
                    Lote total:{" "}
                    {fmtMoney(result.totalBatchCost, selectedCurrency.symbol, selectedCurrency.code)}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#c8101a]/60 bg-[#c8101a]/20 p-4">
                  <p className="font-mono text-[10px] uppercase text-[#ffbdc1]">
                    PVP Sugerido / Kg
                  </p>
                  <p className="mt-1 text-2xl font-black text-white">
                    {fmtMoney(
                      result.retailPricePerKg,
                      selectedCurrency.symbol,
                      selectedCurrency.code
                    )}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#ece0d8]/85">
                    Mayorista:{" "}
                    {fmtMoney(
                      result.wholesalePricePerKg,
                      selectedCurrency.symbol,
                      selectedCurrency.code
                    )}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/5 p-4 text-xs leading-relaxed text-[#ece0d8]/82">
                <div className="flex flex-wrap justify-between gap-2 font-mono">
                  <span>
                    Pieza ({moldSizeKg} kg) PVP:{" "}
                    <strong className="text-white">
                      {fmtMoney(
                        result.retailPricePerWheel,
                        selectedCurrency.symbol,
                        selectedCurrency.code
                      )}
                    </strong>
                  </span>
                  <span>
                    Utilidad directa lote:{" "}
                    <strong className="text-emerald-300">
                      +
                      {fmtMoney(
                        result.netProfitDirect,
                        selectedCurrency.symbol,
                        selectedCurrency.code
                      )}
                    </strong>
                  </span>
                </div>
                <p className="mt-2 text-[#ece0d8]/65">
                  Suero aprovechable estimado: <strong>{result.wheyLiters.toFixed(1)} L</strong>{" "}
                  (apto para requesón/ricotta extra) · Cava recomendada:{" "}
                  <strong>{selectedVariety.agingTempC}</strong>.
                </p>
              </div>
            </div>

            {/* Contextual Amazon Equipment Matching this Batch */}
            <div className="space-y-3 border-t border-white/12 pt-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f4cf7a]">
                Equipo Recomendado en Amazon para este Lote
              </p>
              {selectedVariety.equipmentRecs.map((rec) => (
                <div
                  key={rec.name}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/8 p-3.5"
                >
                  <div className="min-w-[180px] flex-1">
                    <p className="text-sm font-black text-white">{rec.name}</p>
                    <p className="text-[11px] text-[#ece0d8]/70">{rec.role}</p>
                  </div>
                  <AmazonButton
                    queryES={rec.queryES}
                    queryUS={rec.queryUS}
                    compact
                    label="Ver en Amazon"
                  />
                </div>
              ))}

              {guideIsActive && (
                <Link
                  href={`/${selectedVariety.guideSlug}/`}
                  className="inline-block pt-1 text-xs font-black text-[#ff9da2] underline underline-offset-4 hover:text-white"
                >
                  Leer guía técnica completa de {selectedVariety.name} →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
