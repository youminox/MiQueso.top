"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CHAT_ENDPOINT, SESSION_ID_KEY, VISITOR_ID_KEY } from "@/lib/chat-constants";

function isAmazonUrl(href: string): boolean {
  try {
    const u = new URL(href, window.location.origin);
    const host = u.hostname.toLowerCase();
    return (
      host === "amazon.es" ||
      host.endsWith(".amazon.es") ||
      host === "amazon.com" ||
      host.endsWith(".amazon.com") ||
      host === "amzn.to" ||
      host.endsWith(".amzn.to")
    );
  } catch {
    return /amazon\.(es|com)|amzn\.to/i.test(href);
  }
}

export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (els.length === 0) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Global non-blocking capture listener for 100% of outbound Amazon clicks (0 ms delay, URLs untouched)
  useEffect(() => {
    const handleGlobalAmazonClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || !anchor.href) return;
      if (!isAmazonUrl(anchor.href)) return;

      let visitorId = "miqueso-visitor";
      let sessionId: string | null = null;
      try {
        visitorId = window.localStorage.getItem(VISITOR_ID_KEY) || visitorId;
        sessionId = window.localStorage.getItem(SESSION_ID_KEY) || null;
      } catch {
        // ignore storage errors
      }

      const articleEl = document.querySelector<HTMLElement>("[data-article-slug]");
      const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, "") || "home";
      const articleSlug = articleEl?.getAttribute("data-article-slug") || cleanPath;
      const articleTitle =
        articleEl?.getAttribute("data-article-title") ||
        document.querySelector("h1")?.textContent?.trim() ||
        document.title;

      const payload = JSON.stringify({
        action: "track_click",
        category: "amazon",
        target_url: anchor.href,
        page_url: window.location.href,
        article_slug: articleSlug,
        article_title: articleTitle,
        visitor_id: visitorId,
        session_id: sessionId,
      });

      try {
        if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
          const blob = new Blob([payload], { type: "application/json" });
          const sent = navigator.sendBeacon(CHAT_ENDPOINT, blob);
          if (sent) return;
        }
      } catch {
        // fallback to fetch keepalive
      }

      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    };

    document.addEventListener("click", handleGlobalAmazonClick, true);
    return () => document.removeEventListener("click", handleGlobalAmazonClick, true);
  }, []);

  return null;
}
