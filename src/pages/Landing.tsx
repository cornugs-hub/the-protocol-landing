import { Nav } from "../landing/Nav"
import { Community, Faq, FinalCta, Hero, HowItWorks, Pillars, Plans } from "../landing/sections"
import { Footer } from "../components/Footer"
import { useEffect } from "react"
import { useLang } from "../lib/lang"

const TITLE = {
  es: "The Protocol: sube de rango en la vida real",
  en: "The Protocol: rank up in real life",
}

export function Landing() {
  const lang = useLang()
  useEffect(() => {
    document.title = TITLE[lang]
  }, [lang])
  return (
    <div className="landing bg-ink text-white overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Pillars />
        <Community />
        <Plans />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
