"use client";

import { useEffect, useRef } from "react";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) for seamless non-cropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Renders one 16:9 frame (1600x900 virtual coordinates) of the MiQueso.top artisanal
 * cheesemaking scroll film matching Ravel's 5-act tactile choreography:
 * 0-3.5s: Cream milk hills & fresh cut curd texture with crimson-waxed wheel & red trail
 * 3.5-6.2s: Deep cobalt brine wave (#0a2a9c) & noble blue veining ripples ("Salmuera.")
 * 6.2-9.2s: Butter-ochre aging cave dunes (#7a4a00 / #e2b24a) with press & woven rind ("Maduración.")
 * 9.2-12.2s: Close-up woven Manchego pleita & golden cheese crystals pullback ("Espera.")
 * 12.2-15.0s: Full artisan cheeseboard reveal with three wheels united by the crimson thread ("Una rueda.")
 */
function renderCheeseSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pOchre = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pReveal = seg(t, 11.1, 14.3);

  // 1. Cream milk hills & fresh curd contours (Act 1)
  const hillsAlpha = 1 - seg(t, 4.6, 7.0) * 0.85;
  if (hillsAlpha > 0.02 && pReveal < 0.95) {
    ctx.save();
    ctx.globalAlpha = hillsAlpha * (1 - pReveal * 0.85);
    const shiftX = -t * 135;

    // Distant milk-cream hills
    ctx.fillStyle = "#dfd2c9";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y = 515 + Math.sin((x - shiftX * 0.35) * 0.0042) * 58 + Math.cos(x * 0.0085) * 20;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Mid cream curd ridges with tactile woven basket lines
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 605 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.1) * 66;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Subtle cheese-cloth / pleita ribs across the hills
    ctx.strokeStyle = "rgba(122, 74, 0, 0.14)";
    ctx.lineWidth = 3;
    for (let r = 0; r < 6; r++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 32) {
        const y = 635 + r * 38 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.1) * 44;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Soft curd cubes floating near horizon
    ctx.fillStyle = "rgba(255, 250, 245, 0.65)";
    for (let i = 0; i < 9; i++) {
      const cx = ((i * 210 + shiftX * 0.45) % (W + 180) + W + 180) % (W + 180) - 90;
      const cy = 540 + (i % 3) * 42 + Math.sin(t * 1.4 + i) * 8;
      ctx.beginPath();
      ctx.roundRect(cx, cy, 34, 28, 8);
      ctx.fill();
    }
    ctx.restore();
  }

  // 2. Cobalt Brine Wave & Noble Veining (Act 2: "Salmuera.")
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;
    const waveShift = (t - 2.2) * 210;

    // Deep brine swell
    const brineGrad = ctx.createLinearGradient(0, 360, 0, H);
    brineGrad.addColorStop(0, "#1038be");
    brineGrad.addColorStop(0.55, "#0a2a9c");
    brineGrad.addColorStop(1, "#061b66");
    ctx.fillStyle = brineGrad;

    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 18) {
      const y =
        435 +
        Math.sin((x + waveShift * 0.9) * 0.0055) * 78 +
        Math.cos((x - waveShift * 0.4) * 0.011) * 26;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Salt crystal foam & Roquefort-style veining lines
    ctx.strokeStyle = "rgba(236, 224, 216, 0.28)";
    ctx.lineWidth = 4;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 28) {
        const y = 515 + k * 65 + Math.sin((x + waveShift * (0.7 + k * 0.1)) * 0.0065) * 32;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Floating artisan skim ladle silhouette on the crest
    const crestX = 430 + Math.sin(t) * 22;
    const crestY = 420 + Math.sin((crestX + waveShift * 0.9) * 0.0055) * 58;
    ctx.strokeStyle = "#ece0d8";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(crestX - 95, crestY - 120);
    ctx.lineTo(crestX + 20, crestY + 12);
    ctx.stroke();
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.ellipse(crestX + 26, crestY + 16, 48, 18, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 3. Butter-Yellow & Ochre Aging Cave Dunes (Act 3: "Maduración.")
  if (pOchre > 0.01) {
    ctx.save();
    ctx.globalAlpha = pOchre;
    const duneShift = (t - 5.4) * 175;

    const ochreGrad = ctx.createLinearGradient(0, 380, 0, H);
    ochreGrad.addColorStop(0, "#e6b85c");
    ochreGrad.addColorStop(0.55, "#b97a1c");
    ochreGrad.addColorStop(1, "#7a4a00");
    ctx.fillStyle = ochreGrad;

    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 470 + Math.sin((x + duneShift * 0.7) * 0.0045) * 84 + Math.cos(x * 0.009) * 22;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Warm golden cave wood-plank contours
    ctx.strokeStyle = "rgba(255, 240, 200, 0.25)";
    ctx.lineWidth = 3;
    for (let k = 0; k < 6; k++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 30) {
        const y = 550 + k * 54 + Math.sin((x + duneShift * 0.5) * 0.005 + k) * 26;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Close-Up Woven Manchego Pleita & Pullback Banding (Act 4: "Espera.")
  if (pPullback > 0.01 && pReveal < 0.92) {
    ctx.save();
    const a = pPullback * (1 - pReveal * 0.88);
    ctx.globalAlpha = a;

    // Stacked horizontal artisan bands (cream paste, cobalt vein, golden rind)
    const bandY = 180 + pPullback * 90;
    const bandH = 440 - pPullback * 110;
    ctx.fillStyle = "#ece0d8";
    ctx.fillRect(0, bandY, W, bandH * 0.34);
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(0, bandY + bandH * 0.34, W, bandH * 0.32);
    ctx.fillStyle = "#c98c2b";
    ctx.fillRect(0, bandY + bandH * 0.66, W, bandH * 0.34);

    // Diagonal pleita diamond embossing pattern
    ctx.strokeStyle = "rgba(16, 13, 12, 0.16)";
    ctx.lineWidth = 2.5;
    const step = 36;
    for (let x = -H; x < W + H; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, bandY);
      ctx.lineTo(x + bandH, bandY + bandH);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + bandH, bandY);
      ctx.lineTo(x, bandY + bandH);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 5. Rolling Crimson-Waxed Cheese Wheel & Trailing Red Thread (Acts 1–4)
  if (pReveal < 0.85) {
    ctx.save();
    ctx.globalAlpha = 1 - pReveal;
    const progress = clamp(t / 11.2, 0, 1);
    const wheelX = 340 + progress * 860 + Math.sin(t * 1.6) * 45;
    const wheelY =
      560 -
      Math.abs(Math.sin(t * 1.15)) * (pCobalt > 0.2 ? 150 : 75) +
      (pOchre > 0.2 ? 40 : 0);
    const radius = 84 - pPullback * 26;

    // Trailing crimson curd-wire / wax thread
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 660);
    ctx.bezierCurveTo(
      wheelX * 0.33,
      740 - pCobalt * 170,
      wheelX * 0.68,
      460 + pOchre * 140,
      wheelX,
      wheelY
    );
    ctx.stroke();

    // Soft ground shadow
    ctx.fillStyle = "rgba(16, 13, 12, 0.16)";
    ctx.beginPath();
    ctx.ellipse(wheelX, wheelY + radius + 16, radius * 0.9, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rolling red-waxed Gouda/Edam cheese wheel
    ctx.translate(wheelX, wheelY);
    ctx.rotate(t * 2.1);

    const waxGrad = ctx.createRadialGradient(-radius * 0.25, -radius * 0.25, 8, 0, 0, radius);
    waxGrad.addColorStop(0, "#e5242f");
    waxGrad.addColorStop(0.65, "#c8101a");
    waxGrad.addColorStop(1, "#7d070d");
    ctx.fillStyle = waxGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Tactile dark-crimson basket-weave arcs on the wax wheel
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 4;
    for (let i = 0; i < 5; i++) {
      const ang = (i * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * radius * 0.35, Math.sin(ang) * radius * 0.35, radius * 0.52, ang - 0.8, ang + 0.8);
      ctx.stroke();
    }

    // Small cream tasting wedge notch
    ctx.fillStyle = "#f4cf7a";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius * 0.86, -0.25, 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 6. Final Artisan Cheeseboard Reveal (Act 5: "Una rueda.")
  if (pReveal > 0.01) {
    ctx.save();
    ctx.globalAlpha = easeOutCubic(pReveal);
    const scale = 0.84 + 0.16 * easeOutCubic(pReveal);
    ctx.translate(W / 2, H / 2 + 40);
    ctx.scale(scale, scale);
    ctx.translate(-W / 2, -(H / 2 + 40));

    // Warm wooden aging shelf / cheeseboard
    ctx.fillStyle = "#cbb39e";
    ctx.beginPath();
    ctx.roundRect(190, 620, 1220, 74, 24);
    ctx.fill();
    ctx.fillStyle = "#a88b72";
    ctx.fillRect(210, 666, 1180, 28);

    // Wheel 1 (Left): Cobalt-wrapped Blue Cheese
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.roundRect(310, 445, 250, 180, 26);
    ctx.fill();
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.ellipse(435, 450, 125, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0a2a9c";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(360, 445);
    ctx.quadraticCurveTo(420, 470, 480, 440);
    ctx.stroke();

    // Wheel 2 (Center Hero): Crimson-Waxed Artisan Wheel with Cream/Cobalt/Ochre Band Label
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.roundRect(625, 360, 350, 265, 34);
    ctx.fill();
    ctx.fillStyle = "#f2cf7e";
    ctx.beginPath();
    ctx.ellipse(800, 366, 175, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    // Pleita woven band across front
    ctx.fillStyle = "#ece0d8";
    ctx.fillRect(625, 455, 350, 32);
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(625, 487, 350, 30);
    ctx.fillStyle = "#d99b2c";
    ctx.fillRect(625, 517, 350, 32);

    // Wheel 3 (Right): Golden Aged Manchego / Gouda Wheel with cut wedge
    ctx.fillStyle = "#b97a1c";
    ctx.beginPath();
    ctx.roundRect(1040, 430, 255, 195, 26);
    ctx.fill();
    ctx.fillStyle = "#e8bc60";
    ctx.beginPath();
    ctx.ellipse(1168, 435, 127, 36, 0, 0, Math.PI * 2);
    ctx.fill();

    // Continuous crimson wax thread linking all three wheels and exiting toward the right rail
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(270, 560);
    ctx.bezierCurveTo(420, 520, 520, 590, 625, 502);
    ctx.bezierCurveTo(790, 465, 920, 560, 1040, 510);
    ctx.bezierCurveTo(1230, 490, 1420, 610, 1560, 880);
    ctx.stroke();

    ctx.restore();
  }
}

interface OverlaySpec {
  id: string;
  timings: [number, number, number, number];
}

const OVERLAYS: OverlaySpec[] = [
  { id: "s0", timings: [-1, -0.5, 0.3, 0.55] },
  { id: "s1", timings: [1.4, 1.65, 2.05, 2.25] },
  { id: "s2", timings: [2.85, 3.1, 3.55, 3.75] },
  { id: "s3", timings: [4.2, 4.32, 4.55, 4.68] },
  { id: "s4", timings: [5.15, 5.5, 9, 10] },
];

export default function RavelCheeseScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railDiscRef = useRef<HTMLDivElement | null>(null);
  const sayRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vCtx = virtualCanvas.getContext("2d");
    if (!vCtx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stageHeight = window.innerHeight || 800;
    let cssW = window.innerWidth || 1280;
    let cssH = stageHeight;
    let isMobile = false;
    let railTravel = 240;

    let s = 0;
    let lastDrawnS = -999;
    let lastTime = performance.now();
    let rafId = 0;

    function layout() {
      if (!stage || !canvas) return;
      const rect = stage.getBoundingClientRect();
      cssW = Math.max(1, rect.width);
      cssH = Math.max(1, rect.height);
      stageHeight = cssH;
      isMobile = cssW <= 760 || (cssH > cssW && cssW <= 900);

      const maxDpr = isMobile ? 2 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);

      if (railRef.current) {
        railTravel = Math.max(10, railRef.current.clientHeight - 22);
      }
      lastDrawnS = -999;
    }

    function drawFrame(t: number) {
      if (!canvas || !ctx || !vCtx) return;
      const cw = canvas.width;
      const ch = canvas.height;
      renderCheeseSceneToVirtual(vCtx, t);

      const frameIdx = clamp(Math.round(t * 24), 0, 360);
      const sky = getSkyColor(frameIdx);

      ctx.clearRect(0, 0, cw, ch);

      if (isMobile) {
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);

        const zoom = evalZoom(t);
        const pan = evalPan(t);
        const drawnW = cw / zoom;
        const drawnH = drawnW * (900 / 1600);
        const dx = clamp(cw / 2 - pan * drawnW, cw - drawnW, 0);
        const dy = ch - drawnH;

        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, dx, dy, drawnW, drawnH);

        // Seamless top 13% sky fade
        const fadeH = drawnH * 0.13;
        const grad = ctx.createLinearGradient(0, dy, 0, dy + fadeH);
        grad.addColorStop(0, sky);
        grad.addColorStop(1, `${sky}00`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, dy - 2, cw, fadeH + 4);
      } else {
        // Cover-fit centered on desktop
        const targetRatio = 1600 / 900;
        const canvasRatio = cw / ch;
        let dw = cw;
        let dh = ch;
        let dx = 0;
        let dy = 0;
        if (canvasRatio > targetRatio) {
          dw = cw;
          dh = cw / targetRatio;
          dy = (ch - dh) / 2;
        } else {
          dh = ch;
          dw = ch * targetRatio;
          dx = (cw - dw) / 2;
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, dx, dy, dw, dh);
      }
    }

    function updateOverlays(currS: number) {
      for (const spec of OVERLAYS) {
        const el = sayRefs.current[spec.id];
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = spec.timings;
        const visible = currS >= inFrom && currS <= outTo + 0.05;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = easeOutCubic(seg(currS, inFrom + gap, inTo + gap));
          const b = seg(currS, outFrom, outTo);
          const yPct = (1 - a - b * b) * 112;
          span.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
        });

        const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
        fades.forEach((f) => {
          const a = easeOutCubic(seg(currS, inFrom, inTo));
          const b = seg(currS, outFrom, outTo);
          f.style.opacity = `${(a * (1 - b)).toFixed(3)}`;
        });
      }
    }

    function updateRailAndHeader(currS: number) {
      const p = clamp(currS / 6, 0, 1);
      if (railRef.current) {
        railRef.current.style.opacity = currS > 6.3 ? "0" : "1";
      }
      if (railDiscRef.current) {
        railDiscRef.current.style.transform = `translate3d(0, ${(p * railTravel).toFixed(1)}px, 0) rotate(${(p * 900).toFixed(1)}deg)`;
      }
      window.dispatchEvent(new CustomEvent("miqueso-film-scroll", { detail: { s: currS } }));
    }

    function getReducedMotionTime(currS: number): number {
      if (currS < 0.9) return 0;
      if (currS < 2.5) return 5.04;
      if (currS < 4.0) return 7.62;
      if (currS < 5.0) return 11.0;
      return 15.0;
    }

    function tick(now: number) {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const wrapTop = wrapRef.current ? wrapRef.current.offsetTop : 0;
      const goal = Math.max(0, (window.scrollY - wrapTop) / Math.max(1, stageHeight));

      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) {
          s = goal;
        } else {
          s += diff * (1 - Math.exp(-dt / 0.1));
        }
      }

      if (Math.abs(s - lastDrawnS) > 0.00025) {
        lastDrawnS = s;
        if (s <= 7.1) {
          const filmT = reducedMotion ? getReducedMotionTime(s) : evalFilmTime(clamp(s, 0, 6));
          drawFrame(filmT);
          updateOverlays(s);
        }
        updateRailAndHeader(s);
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    s = Math.max(0, window.scrollY / Math.max(1, stageHeight));
    drawFrame(reducedMotion ? getReducedMotionTime(s) : evalFilmTime(clamp(s, 0, 6)));
    updateOverlays(s);
    updateRailAndHeader(s);
    rafId = requestAnimationFrame(tick);

    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with Rolling Crimson-Waxed Cheese Wheel */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={railDiscRef} className="ravel-rail-disc">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M5 9 C9 6, 15 6, 19 9" fill="none" stroke="#7d070d" strokeWidth="1.3" />
            <path d="M4 13 C9 10, 15 10, 20 13" fill="none" stroke="#7d070d" strokeWidth="1.3" />
            <path d="M6 17 C10 15, 14 15, 18 17" fill="none" stroke="#7d070d" strokeWidth="1.3" />
            <path d="M12 2 L16 11 L7 14" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <circle cx="15" cy="8" r="1.4" fill="#f4cf7a" />
          </svg>
        </div>
      </div>

      {/* 700svh Pinned Scroll-Scrubbed Artisanal Cheesemaking Film */}
      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div ref={stageRef} className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Una rueda de queso artesanal encerada en rojo cruza colinas de leche y cuajada, una ola de salmuera cobalto y dunas doradas de maduración hasta revelarse en una tabla maestra"
          />

          {/* s0: Opening Headline */}
          <div
            id="s0"
            ref={(el) => {
              sayRefs.current.s0 = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%", maxWidth: "min(92vw, 960px)" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo empieza con</span>
                </span>
                <span className="ln">
                  <span>leche viva.</span>
                </span>
              </h1>
              <p className="sub" style={{ marginTop: "0.9em" }}>
                <span className="ln">
                  <span>Quesería artesanal hecha en tu propia cocina.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s1: Cobalt Brine Beat */}
          <div
            id="s1"
            ref={(el) => {
              sayRefs.current.s1 = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%", maxWidth: "min(90vw, 720px)" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Salmuera.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Equilibrio mineral y corteza firme.</span>
                </span>
              </p>
              <div data-fade="">
                <a href="#curado-de-cava" className="more">
                  Ver quesos de cava
                </a>
              </div>
            </div>
          </div>

          {/* s2: Ochre Aging Beat */}
          <div
            id="s2"
            ref={(el) => {
              sayRefs.current.s2 = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%", maxWidth: "min(90vw, 760px)" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Maduración.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Prensa exacta, humedad y paciencia.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s3: Pullback Beat */}
          <div
            id="s3"
            ref={(el) => {
              sayRefs.current.s3 = el;
            }}
            className="ravel-say"
          >
            <p
              className="ravel-say-s3 ravel-h absolute text-white"
              style={{
                left: "62%",
                top: "60%",
                fontSize: "clamp(34px, 4.6vw, 84px)",
                textShadow: "0 4px 24px rgba(16,13,12,0.35)",
              }}
            >
              <span className="ln">
                <span>Espera.</span>
              </span>
            </p>
          </div>

          {/* s4: Final Reveal */}
          <div
            id="s4"
            ref={(el) => {
              sayRefs.current.s4 = el;
            }}
            className="ravel-say"
          >
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-baseline justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Una</span>
              </span>
              <span className="ln">
                <span>rueda.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute"
              style={{ left: "var(--pad)", bottom: "36px", maxWidth: "12em" }}
            >
              <span className="ln">
                <span>De diez litros de leche,</span>
              </span>
              <span className="ln">
                <span>una pieza irrepetible.</span>
              </span>
            </p>

            <div
              data-fade=""
              className="ravel-say-s4-btn absolute"
              style={{ right: "calc(var(--pad) + 36px)", bottom: "32px" }}
            >
              <a href="#calculadora" className="btn">
                Calcular mi lote
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
