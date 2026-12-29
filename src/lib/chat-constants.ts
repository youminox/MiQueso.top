export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/miqueso-chat";

export const OPEN_CHAT_EVENT = "miqueso-open-chat";
export const CALCULATOR_PRESET_EVENT = "miqueso-calculator-preset";
export const VISITOR_ID_KEY = "miqueso_visitor_id";
export const SESSION_ID_KEY = "miqueso_chat_session_id";

export function openChatWithPrompt(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToCalculator(preset?: { varietyId?: string; milkId?: string }) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(CALCULATOR_PRESET_EVENT, { detail: preset }));
  }
  const el = document.getElementById("calculadora");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calculadora-rendimiento/";
  }
}
