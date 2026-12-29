import type { Metadata } from "next";
import Link from "next/link";
import CheeseYieldCostCalculator from "@/components/CheeseYieldCostCalculator";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Rendimiento de Leche, Costos y Precio de Venta de Quesos | ${SITE_DOMAIN}`,
  description:
    "Calcula cuántos kilos de queso salen de tu leche (vaca, cabra, oveja o búfala), litros necesarios por kilo, merma de maduración, costo real de producción y precio de venta sugerido.",
  alternates: { canonical: `${SITE_URL}/calculadora-rendimiento/` },
};

export default function CalculadoraRendimientoPage() {
  const published = getPublishedArticleIndex();
  const publishedSlugs = published.map((a) => a.slug);

  return (
    <div className="pt-24 sm:pt-28">
      <div className="wrap mb-4">
        <nav
          aria-label="Migas de pan"
          className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#100d0c]/65"
        >
          <Link href="/" className="hover:text-[#c8101a]">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-[#100d0c]">Calculadora de Rendimiento y Costos</span>
        </nav>
      </div>

      <CheeseYieldCostCalculator publishedSlugs={publishedSlugs} standalone />

      <section className="border-t border-[#100d0c]/12 bg-white py-16">
        <div className="wrap max-w-4xl space-y-6">
          <h2 className="text-3xl font-black tracking-tight text-[#100d0c]">
            Cómo funciona nuestra fórmula predictiva de rendimiento quesero
          </h2>
          <p className="text-base leading-relaxed text-[#100d0c]/82">
            La calculadora combina la recuperación teórica de sólidos lácteos basada en la ecuación
            clásica de <strong>Van Slyke</strong> (retención de grasa y caseína de la leche) con el
            factor de humedad característico de cada familia de queso (desde pastas frescas de alta
            humedad como Burgos o Ricotta hasta pastas cocidas y curadas como Manchego o Parmesano)
            y la pérdida de peso real por evaporación en cava.
          </p>
          <p className="text-base leading-relaxed text-[#100d0c]/82">
            Para emprendedores y microqueserías artesanales, el escandallo integra materia prima,
            cuajo y cultivos lácticos, energía, cera o envasado al vacío y mano de obra opcional,
            calculando el <strong>costo unitario neto sobre peso vendible final</strong> (después de
            la merma) para evitar subestimar el precio de venta.
          </p>
        </div>
      </section>
    </div>
  );
}
