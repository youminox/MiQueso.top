"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import { formatAmazonFetchedAt } from "@/lib/amazon-creators-client";
import {
  CHAT_ENDPOINT,
  OPEN_CHAT_EVENT,
  SESSION_ID_KEY,
  VISITOR_ID_KEY,
} from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  name: string;
  badge?: string | null;
  best_for?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
  live?: boolean;
  region?: AmazonRegion;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el maestro quesero virtual de MiQueso.top. Cuéntame cuántos litros de leche vas a usar, qué variedad quieres elaborar o qué prensa, molde, termómetro o medidor de pH buscas y te ayudo al instante.";

const INITIAL_SUGGESTIONS = [
  "¿Cuántos litros de leche de vaca necesito para 1 kg de queso fresco y 1 kg de manchego?",
  "¿Qué medidor de pH de lanza recomiendas para queso: Apera PH60S o Testo 205?",
  "¿Qué kit para hacer queso en casa es mejor para principiantes: Lékué o Mad Millie?",
];

function renderContentWithLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      const isAmz = /amazon\.(es|com)|amzn\.to/i.test(part);
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel={isAmz ? "nofollow sponsored noopener noreferrer" : "noopener noreferrer"}
          className="font-bold text-[#c8101a] underline break-all"
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function ChatProductCard({
  product,
  activeRegion,
}: {
  product: ChatRecommendedProduct;
  activeRegion: AmazonRegion;
}) {
  const [imgErr, setImgErr] = useState(false);
  const effectiveRegion = product.region || activeRegion;
  const isLiveES =
    effectiveRegion === "ES" && Boolean(product.live) && Boolean(product.price_display);
  const fetchedLabel = isLiveES ? formatAmazonFetchedAt(product.fetched_at) : null;

  return (
    <div className="rounded-xl border border-[#100d0c]/12 bg-[#f6eee9] p-2.5 text-[#100d0c]">
      <div className="flex items-start gap-2.5">
        {product.image_url && !imgErr && (
          <a
            href={product.url}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1"
          >
            <img
              src={product.image_url}
              alt={product.name}
              loading="lazy"
              onError={() => setImgErr(true)}
              className="h-full w-full object-contain"
            />
          </a>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1">
            {product.badge && (
              <span className="rounded-full bg-[#c8101a]/12 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#c8101a]">
                {product.badge}
              </span>
            )}
            {isLiveES && product.in_stock && !product.is_out_of_stock && (
              <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-800">
                ✓ En stock
              </span>
            )}
            {effectiveRegion === "ES" && product.live && product.is_out_of_stock && (
              <span className="rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-900">
                Sin stock
              </span>
            )}
          </div>
          <p className="mt-1 line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
            {product.name}
          </p>
          {product.best_for && (
            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#100d0c]/70">
              {product.best_for}
            </p>
          )}

          {/* Strict Hybrid Mode: live EUR price only when ES + live + price_display */}
          {isLiveES && (
            <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
              <span className="font-mono text-xs font-black text-[#100d0c]">
                {product.price_display}
              </span>
              {product.list_price_display &&
                product.list_price_display !== product.price_display && (
                  <span className="font-mono text-[10px] text-[#100d0c]/45 line-through">
                    {product.list_price_display}
                  </span>
                )}
              {typeof product.savings_percentage === "number" &&
                product.savings_percentage > 0 && (
                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-black text-white">
                    -{product.savings_percentage}%
                  </span>
                )}
            </div>
          )}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <a
              href={product.url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
            >
              <span>
                {effectiveRegion === "ES" ? "Ver en Amazon.es" : "Ver en Amazon.com"}
              </span>
              <span aria-hidden="true">↗</span>
            </a>
            {fetchedLabel && (
              <span className="text-[9px] text-[#100d0c]/50">Act. {fetchedLabel}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("miqueso-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);

    try {
      let vid = localStorage.getItem(VISITOR_ID_KEY);
      if (!vid) {
        vid = `mqs-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem(VISITOR_ID_KEY, vid);
      }
      setVisitorId(vid);
      const savedSession = localStorage.getItem(SESSION_ID_KEY);
      if (savedSession) setSessionId(savedSession);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener(REGION_EVENT, onRegion);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: currentRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) {
          setSessionId(data.session_id);
          try {
            localStorage.setItem(SESSION_ID_KEY, String(data.session_id));
          } catch {
            // ignore
          }
        }
        const recs = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply, recommended_products: recs },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o calcula tu lote en MiQueso.top/calculadora-rendimiento/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, estima tu rendimiento lácteo, costos y precio de venta en MiQueso.top/calculadora-rendimiento/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="flex h-[560px] w-[min(92vw,410px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-[#ece0d8]">
            <div>
              <p className="text-sm font-black text-white">Asesor Quesero MiQueso.top</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#c8101a]">
                En línea · Amazon {region === "ES" ? "España" : "USA / Latam"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm text-white hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`space-y-2 ${m.role === "user" ? "ml-auto max-w-[88%]" : "max-w-[94%]"}`}
              >
                <div
                  className={`rounded-2xl px-4 py-3 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#c8101a] text-white"
                      : "bg-white text-[#100d0c] shadow-sm"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{renderContentWithLinks(m.content)}</div>
                </div>

                {m.role === "assistant" &&
                  m.recommended_products &&
                  m.recommended_products.length > 0 && (
                    <div className="space-y-2 pl-1">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7a4a00]">
                        Equipamiento recomendado en Amazon
                      </p>
                      {m.recommended_products.slice(0, 3).map((prod, pIdx) => (
                        <ChatProductCard
                          key={prod.asin || prod.id || `${prod.name}-${pIdx}`}
                          product={prod}
                          activeRegion={region}
                        />
                      ))}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="max-w-[75%] rounded-2xl bg-white px-4 py-3 text-xs font-bold text-[#100d0c]/60">
                Consultando fórmulas y equipamiento quesero...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f6eee9] px-3 py-2.5">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-left text-[11px] font-bold text-[#100d0c] transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/15 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu duda sobre quesos o equipos..."
              className="flex-1 rounded-full border border-[#100d0c]/15 bg-[#f6eee9] px-4 py-2.5 text-xs font-semibold text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c8101a] text-sm font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-50"
              aria-label="Enviar mensaje"
            >
              →
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#100d0c] px-5 py-3.5 text-sm font-black text-white shadow-2xl transition-transform hover:scale-105 hover:bg-[#c8101a]"
          aria-label="Abrir chat asesor de quesería artesanal"
        >
          <span aria-hidden="true">🧀</span>
          <span>Asesor Quesero</span>
        </button>
      )}
    </div>
  );
}
