"use client";

import { useEffect, useRef } from "react";
import { scrollToCalculator } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelCheeseShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="obrador" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Curd-Wire / Wax Thread */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="obrador-inner">
        <h2 className="ravel-h" style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}>
          Dos caminos.
          <br />
          Una misma leche.
        </h2>

        {/* Row 1: El Fresco del Día */}
        <article id="fresco-del-dia" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              role="img"
              aria-label="Ilustración editorial de cesta de desuerado de queso fresco artesanal con cuajada cremosa, termómetro de sonda y gasa de quesería"
              className="h-auto w-full max-w-[500px] drop-shadow-2xl"
            >
              <circle cx="300" cy="300" r="245" fill="#f6eee9" stroke="#100d0c" strokeWidth="6" />
              {/* Perforated ricotta/fresco basket mold */}
              <path
                d="M150 250 L450 250 L410 445 Q405 465 385 465 L215 465 Q195 465 190 445 Z"
                fill="#ffffff"
                stroke="#100d0c"
                strokeWidth="7"
              />
              {/* Basket drainage slots */}
              {[205, 245, 285, 325, 365].map((x) => (
                <rect key={x} x={x} y="290" width="16" height="125" rx="8" fill="#ece0d8" stroke="#100d0c" strokeWidth="3" />
              ))}
              {/* Fresh cream cheese dome rising from basket */}
              <ellipse cx="300" cy="245" rx="145" ry="44" fill="#fffdf9" stroke="#100d0c" strokeWidth="7" />
              <path
                d="M168 238 Q220 170 300 165 Q380 170 432 238"
                fill="#fffdf9"
                stroke="#100d0c"
                strokeWidth="6"
              />
              {/* Precision dairy probe thermometer */}
              <line x1="365" y1="225" x2="455" y2="120" stroke="#100d0c" strokeWidth="8" strokeLinecap="round" />
              <circle cx="465" cy="110" r="34" fill="#c8101a" stroke="#100d0c" strokeWidth="6" />
              <circle cx="465" cy="110" r="18" fill="#ffffff" />
              <line x1="465" y1="110" x2="475" y2="100" stroke="#c8101a" strokeWidth="4" strokeLinecap="round" />
              {/* Whey droplets */}
              <circle cx="240" cy="498" r="11" fill="#0a2a9c" />
              <circle cx="300" cy="512" r="14" fill="#0a2a9c" />
              <circle cx="360" cy="495" r="9" fill="#0a2a9c" />
            </svg>
          </div>

          <div className="row-copy">
            <h3>El Fresco del Día.</h3>
            <p>
              Queso fresco tipo Burgos, mozzarella en 30 minutos, Oaxaca, panela, costeño y
              requesón de suero. Sin cámara de maduración: del cazo a la mesa en menos de una hora
              con rendimiento de 14% a 18%.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToCalculator({ varietyId: "queso-fresco-blanco" })}
                className="btn text-base"
              >
                Calcular lote fresco
              </button>
              <a href="/categoria/kits-hacer-queso/" className="more">
                Ver kits recomendados
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: El Curado de Cava */}
        <article id="curado-de-cava" className="row">
          <div
            className="row-copy row-alt-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>El Curado de Cava.</h3>
            <p>
              Prensado progresivo con pleita, control de pH en lanza, baño en salmuera al 20% y
              maduración estable entre 10 y 13 °C para manchegos, goudas, cheddars y quesos azules
              con carácter de obrador.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToCalculator({ varietyId: "manchego-oveja-curado" })}
                className="btn text-base"
              >
                Calcular lote curado
              </button>
              <a href="/categoria/prensas-moldes-queso/" className="more">
                Prensas y moldes
              </a>
            </div>
          </div>

          <div
            ref={visual2Ref}
            className="row-visual row-alt-visual"
            style={{ order: 2 }}
          >
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              role="img"
              aria-label="Ilustración editorial de rueda de queso madurado encerada en rojo carmesí con cuña cortada, prensa de tornillo y curva de maduración"
              className="h-auto w-full max-w-[500px] drop-shadow-2xl"
            >
              <circle cx="300" cy="300" r="245" fill="#100d0c" />
              {/* Wooden aging shelf */}
              <rect x="115" y="425" width="370" height="32" rx="12" fill="#c98c2b" />
              {/* Crimson-waxed wheel body */}
              <path
                d="M150 250 L450 250 L450 415 Q450 432 300 432 Q150 432 150 415 Z"
                fill="#c8101a"
                stroke="#ece0d8"
                strokeWidth="6"
              />
              {/* Top golden paste ellipse */}
              <ellipse cx="300" cy="250" rx="150" ry="52" fill="#f2cf7e" stroke="#ece0d8" strokeWidth="6" />
              {/* Cut wedge revealing interior eyes */}
              <path
                d="M300 250 L438 272 L438 418 L300 400 Z"
                fill="#e2b24a"
                stroke="#100d0c"
                strokeWidth="5"
              />
              <circle cx="350" cy="325" r="14" fill="#7a4a00" opacity="0.45" />
              <circle cx="395" cy="355" r="10" fill="#7a4a00" opacity="0.45" />
              <circle cx="372" cy="295" r="8" fill="#7a4a00" opacity="0.45" />
              {/* Cobalt hygrometer / pH badge */}
              <rect x="145" y="135" width="142" height="58" rx="14" fill="#0a2a9c" stroke="#ece0d8" strokeWidth="4" />
              <text x="216" y="172" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily="monospace">
                pH 5.25
              </text>
              {/* Temp/Humidity badge */}
              <rect x="315" y="135" width="142" height="58" rx="14" fill="#7a4a00" stroke="#ece0d8" strokeWidth="4" />
              <text x="386" y="172" textAnchor="middle" fill="#ffffff" fontSize="21" fontWeight="900" fontFamily="monospace">
                12°C · 85%
              </text>
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}
