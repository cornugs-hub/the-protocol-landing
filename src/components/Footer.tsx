import { Link } from "react-router-dom"
import type { ReactNode } from "react"
import { Wordmark } from "./Wordmark"
import { useLang } from "../lib/lang"

const T = {
  es: {
    tagline: "{t.tagline}",
    app: "La app", how: "Cómo funciona", pillars: "Pilares", download: "Descargar",
    privacy: "Privacidad", terms: "Términos", deletion: "Borrar mi cuenta", contact: "Contacto",
    rights: "Todos los derechos reservados.", icons: "Íconos", basedOn: "basados en", by: "de", ccLang: "deed.es",
  },
  en: {
    tagline: "Rank up in real life: body, energy, spirit and mind in one system.",
    app: "The app", how: "How it works", pillars: "Pillars", download: "Download",
    privacy: "Privacy", terms: "Terms", deletion: "Delete my account", contact: "Contact",
    rights: "All rights reserved.", icons: "Icons", basedOn: "based on", by: "by", ccLang: "deed.en",
  },
}

export function Footer() {
  const t = T[useLang()]
  return (
    <footer className="w-full border-t border-white/[0.06] py-14 sm:py-16 bg-ink-deep">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-2 md:grid-cols-3 gap-10 sm:gap-12">
        <div className="col-span-2 md:col-span-1">
          <Wordmark />
          <p className="mt-5 text-white/50 text-sm leading-relaxed max-w-xs">
            {t.tagline}
          </p>
        </div>
        <FooterCol title={t.app}>
          <FooterAnchor href="/#como-funciona">{t.how}</FooterAnchor>
          <FooterAnchor href="/#pilares">{t.pillars}</FooterAnchor>
          <FooterAnchor href="/#premium">Premium</FooterAnchor>
          <FooterAnchor href="/#descargar">{t.download}</FooterAnchor>
        </FooterCol>
        <FooterCol title="Legal">
          <FooterRouterLink to="/privacy">{t.privacy}</FooterRouterLink>
          <FooterRouterLink to="/terms">{t.terms}</FooterRouterLink>
          <FooterRouterLink to="/account-deletion">{t.deletion}</FooterRouterLink>
          <FooterAnchor href="mailto:support@cornugs.com">{t.contact}</FooterAnchor>
        </FooterCol>
      </div>
      <div className="mt-12 pt-6 border-t border-white/[0.05] max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:justify-between gap-2 text-white/40 text-[13px]">
        <span>© 2026 Cornugs. {t.rights}</span>
        <span className="text-white/30 text-[12px]">
          {t.icons}:{" "}
          <a href="https://github.com/dqev/reicon" className="hover:text-white/60 transition-colors" target="_blank" rel="noopener noreferrer">Reicon</a>{" "}
          (MIT), {t.basedOn}{" "}
          <a href="https://solar-icons.vercel.app/" className="hover:text-white/60 transition-colors" target="_blank" rel="noopener noreferrer">Solar Icons</a>{" "}
          {t.by} 480 Design (
          <a href={`https://creativecommons.org/licenses/by/4.0/${t.ccLang}`} className="hover:text-white/60 transition-colors" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
          )
        </span>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="font-headline font-bold text-white text-[15px] mb-4">{title}</h4>
      <ul className="space-y-3">{children}</ul>
    </div>
  )
}

function FooterAnchor({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <a href={href} className="text-white/55 hover:text-white transition-colors text-[14px]">
        {children}
      </a>
    </li>
  )
}

function FooterRouterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-white/55 hover:text-white transition-colors text-[14px]">
        {children}
      </Link>
    </li>
  )
}
