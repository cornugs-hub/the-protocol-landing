import { useEffect, useState } from "react"
import { Wordmark } from "../components/Wordmark"
import { Close, Menu } from "./icons"
import { setLang, useLang, type Lang } from "../lib/lang"

const T = {
  es: {
    links: [
      { href: "#como-funciona", label: "Cómo funciona" },
      { href: "#pilares", label: "Pilares" },
      { href: "#premium", label: "Premium" },
      { href: "#preguntas", label: "Preguntas" },
    ],
    download: "Descargar gratis",
    home: "The Protocol, inicio",
    open: "Abrir menú",
    close: "Cerrar menú",
    langLabel: "Idioma",
  },
  en: {
    links: [
      { href: "#como-funciona", label: "How it works" },
      { href: "#pilares", label: "Pillars" },
      { href: "#premium", label: "Premium" },
      { href: "#preguntas", label: "Questions" },
    ],
    download: "Download free",
    home: "The Protocol, home",
    open: "Open menu",
    close: "Close menu",
    langLabel: "Language",
  },
}

/** ES / EN, remembered on this device (src/lib/lang.ts). */
export function LangToggle({ className = "" }: { className?: string }) {
  const lang = useLang()
  const opts: Lang[] = ["es", "en"]
  return (
    <div
      role="group"
      aria-label={T[lang].langLabel}
      className={`inline-flex items-center rounded-full border border-white/15 p-0.5 text-[13px] font-headline font-bold ${className}`}
    >
      {opts.map((o) => (
        <button
          key={o}
          type="button"
          lang={o}
          aria-pressed={lang === o}
          onClick={() => setLang(o)}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            lang === o ? "bg-white/15 text-white" : "text-white/50 hover:text-white"
          }`}
        >
          {o.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function Nav() {
  const t = T[useLang()]
  const LINKS = t.links
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-ink/90 backdrop-blur-xl border-b border-white/[0.06]" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between">
        <a href="#" aria-label={t.home}>
          <Wordmark />
        </a>
        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[15px] text-white/70 hover:text-white transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <LangToggle className="mr-1" />
          <a
            href="#descargar"
            className="hidden sm:inline-flex whitespace-nowrap items-center rounded-full bg-white text-ink font-headline font-bold text-[15px] px-5 py-2.5 hover:bg-white/90 transition-colors"
          >
            {t.download}
          </a>
          <button
            type="button"
            className="lg:hidden grid place-items-center w-11 h-11 rounded-full text-white hover:bg-white/10"
            aria-label={open ? t.close : t.open}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>
      {open ? (
        <ul className="lg:hidden px-5 pb-5 grid gap-1">
          {[...LINKS, { href: "#descargar", label: t.download }].map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-lg text-white/85 hover:bg-white/5"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  )
}
