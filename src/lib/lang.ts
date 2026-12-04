import { useSyncExternalStore } from "react"

// One language for the whole site. First visit: the browser's preferred
// language (Spanish if it is any kind of Spanish, English otherwise). Once
// the visitor picks ES/EN it is remembered on this device. The static legal
// pages in public/ read and write the same key.

export type Lang = "es" | "en"

const KEY = "protocol_lang"

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === "es" || saved === "en") return saved
  } catch {
    // storage blocked: fall back to the browser
  }
  const first = (navigator.languages && navigator.languages[0]) || navigator.language || "en"
  return first.toLowerCase().startsWith("es") ? "es" : "en"
}

let current: Lang = typeof window === "undefined" ? "es" : detectLang()
const listeners = new Set<() => void>()

function apply(lang: Lang) {
  if (typeof document !== "undefined") document.documentElement.lang = lang
}
apply(current)

export function setLang(lang: Lang) {
  current = lang
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    // ignore
  }
  apply(lang)
  listeners.forEach((l) => l())
}

export function useLang(): Lang {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
    () => current,
  )
}
