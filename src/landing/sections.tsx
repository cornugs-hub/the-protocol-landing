import type { ReactNode } from "react"
import { Phone, SectionTitle, StoreButtons } from "./parts"
import { Book, Check, Chevron, Dumbbell, ForkKnife, Meditation } from "./icons"
import { useLang, type Lang } from "../lib/lang"

/** The app's own capture in the visitor's language (public/shots/es|en). */
const shot = (lang: Lang, name: string) => `/shots/${lang}/${name}.webp`

// Rank colours and names are the app's (colors.dart, app_translations.dart).
const RANKS = [
  { l: "E", es: "Novato", en: "Novice", c: "#6B7280" },
  { l: "D", es: "Aprendiz", en: "Apprentice", c: "#8B5CF6" },
  { l: "C", es: "Guerrero", en: "Warrior", c: "#3B82F6" },
  { l: "B", es: "Élite", en: "Elite", c: "#10B981" },
  { l: "A", es: "Maestro", en: "Master", c: "#F59E0B" },
  { l: "S", es: "Leyenda", en: "Legend", c: "#FFC83D" },
]

/** E → S, lit one after another once when the page opens (the only
 *  animation that runs on its own; reduced motion shows it lit). */
function RankLadder() {
  const lang = useLang()
  return (
    <ol className="flex items-end gap-1.5 sm:gap-2" aria-label={lang === "es" ? "Rangos de E a S" : "Ranks from E to S"}>
      {RANKS.map((r, i) => (
        <li
          key={r.l}
          className="rank-step flex flex-col items-center"
          style={{ ["--c" as string]: r.c, ["--d" as string]: `${0.25 + i * 0.16}s` }}
        >
          <span
            className={`rank-letter font-headline font-bold grid place-items-center rounded-xl ${
              r.l === "S" ? "rank-s w-14 h-14 sm:w-16 sm:h-16 text-3xl sm:text-4xl" : "w-10 h-10 sm:w-12 sm:h-12 text-xl sm:text-2xl"
            }`}
          >
            {r.l}
          </span>
          <span className="mt-1.5 text-[10px] sm:text-[11px] text-white/50">{r[lang]}</span>
        </li>
      ))}
    </ol>
  )
}

const HERO = {
  es: {
    h: "Sube de rango en la vida real.",
    p: "The Protocol convierte tu entreno, tu alimentación, tu mente y tus meditaciones en misiones diarias. Cúmplelas, gana XP y sube de E a S.",
    free: "Gratis en iPhone y Android.",
    legend: "Menos del 1% llega a Leyenda: necesitas 90 días seguidos sin fallar.",
    alt: "Inicio de The Protocol: rango, racha y los cuatro pilares al 100%",
  },
  en: {
    h: "Rank up in real life.",
    p: "The Protocol turns your training, your nutrition, your mind and your meditation into daily missions. Complete them, earn XP and climb from E to S.",
    free: "Free on iPhone and Android.",
    legend: "Fewer than 1% reach Legend: it takes 90 days in a row without missing.",
    alt: "The Protocol home: rank, streak and the four pillars at 100%",
  },
}

export function Hero() {
  const lang = useLang()
  const t = HERO[lang]
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24">
      <div aria-hidden="true" className="hero-aura" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-10 items-center">
        <div>
          <h1 className="font-headline font-bold text-white tracking-tight text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
            {t.h}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl">{t.p}</p>
          <StoreButtons className="mt-8" />
          <p className="mt-3 text-sm text-white/45">{t.free}</p>
          <div className="mt-10">
            <RankLadder />
            <p className="mt-4 text-sm text-white/55 max-w-md">{t.legend}</p>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Phone
            src={shot(lang, "home")}
            alt={t.alt}
            glow="rgba(123,104,240,0.55)"
            eager
            className="w-[250px] sm:w-[290px] lg:w-[320px]"
          />
        </div>
      </div>
    </section>
  )
}

const HOW = {
  es: {
    title: "Así funciona",
    lead: "Sin listas de pendientes eternas. El sistema te dice qué hacer hoy y tú decides si cumples.",
    steps: [
      { t: "Recibe tus misiones", d: "Cada día el sistema te da misiones de los cuatro pilares, ajustadas a tu rango." },
      {
        t: "Cúmplelas y gana XP",
        d: "Entrena, registra tu comida, medita o lee. Cada misión cumplida suma XP y alarga tu racha.",
      },
      { t: "Sube de rango", d: "Tu rango sale de tu XP. Si dejas de cumplir varios días, baja. Por eso vale algo." },
    ],
    altMissions: "Misiones del día",
    altRank: "Subida a rango S, Leyenda",
  },
  en: {
    title: "How it works",
    lead: "No endless to-do lists. The system tells you what to do today, and you decide whether you deliver.",
    steps: [
      { t: "Get your missions", d: "Every day the system gives you missions across the four pillars, scaled to your rank." },
      {
        t: "Complete them, earn XP",
        d: "Train, log your food, meditate or read. Every mission you complete adds XP and extends your streak.",
      },
      { t: "Rank up", d: "Your rank comes from your XP. Stop delivering for a few days and it drops. That's why it means something." },
    ],
    altMissions: "Today's missions",
    altRank: "Ranking up to S, Legend",
  },
}

export function HowItWorks() {
  const lang = useLang()
  const t = HOW[lang]
  return (
    <section id="como-funciona" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionTitle title={t.title} lead={t.lead} />
        <div className="mt-14 grid lg:grid-cols-[1fr_auto] gap-14 items-center">
          <ol className="grid gap-8 sm:gap-10">
            {t.steps.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[auto_1fr] gap-5">
                <span className="step-num font-headline font-bold">{i + 1}</span>
                <div>
                  <h3 className="font-headline font-bold text-white text-2xl">{s.t}</h3>
                  <p className="mt-2 text-white/65 text-[17px] leading-relaxed max-w-lg">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex gap-4 sm:gap-6 justify-center">
            <Phone src={shot(lang, "misiones")} alt={t.altMissions} className="w-[160px] sm:w-[220px]" />
            <Phone
              src={shot(lang, "rankup")}
              alt={t.altRank}
              glow="rgba(255,200,61,0.45)"
              className="w-[160px] sm:w-[220px] mt-10"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

type PillarText = { name: string; title: string; body: string; points: string[]; alt: string }

const PILLARS: {
  key: string
  color: string
  icon: ReactNode
  shot: string
  wide?: boolean
  es: PillarText
  en: PillarText
}[] = [
  {
    key: "cuerpo",
    color: "#FF4B4B",
    icon: <Dumbbell />,
    shot: "entreno",
    es: {
      name: "Cuerpo",
      title: "Registra cada serie en segundos",
      body: "Más de 1,300 ejercicios con su técnica y los músculos que trabajan. Pesos, repeticiones y descansos sin libreta.",
      points: ["Rutinas propias y plantillas", "Tu historial en cada ejercicio", "Resumen de músculos al terminar"],
      alt: "Entreno en curso: press de banca con sus series",
    },
    en: {
      name: "Body",
      title: "Log every set in seconds",
      body: "Over 1,300 exercises with their technique and the muscles they work. Weights, reps and rest times, no notebook needed.",
      points: ["Your own routines and templates", "Your history on every exercise", "Muscle summary when you finish"],
      alt: "Workout in progress: bench press with its sets",
    },
  },
  {
    key: "energia",
    color: "#00FF94",
    icon: <ForkKnife />,
    shot: "ia",
    es: {
      name: "Energía",
      title: "Toma foto a tu plato y listo",
      body: "La IA reconoce cada alimento y te da calorías y macros. También puedes dictarlo, escanear el código de barras o la etiqueta.",
      points: ["Foto, voz, texto o código de barras", "Corrige lo que no cuadre", "Agua y metas del día"],
      alt: "Escaneo de comida con IA: plato con 548 kcal y sus alimentos",
    },
    en: {
      name: "Energy",
      title: "Snap your plate and you're done",
      body: "AI recognizes each food and gives you calories and macros. You can also say it, or scan the barcode or the label.",
      points: ["Photo, voice, text or barcode", "Fix anything that's off", "Water and daily goals"],
      alt: "AI food scan: a 548 kcal plate and its foods",
    },
  },
  {
    key: "espiritu",
    color: "#7B68F0",
    icon: <Meditation />,
    shot: "respira",
    es: {
      name: "Espíritu",
      title: "Respira, medita, enfócate",
      body: "Meditaciones guiadas y ejercicios de respiración para calmarte, enfocarte o recuperarte después de entrenar.",
      points: ["Audio guiado en español e inglés", "Para calmar, enfocar o fortalecer", "Cuenta para tus misiones del día"],
      alt: "Ejercicio de respiración guiada",
    },
    en: {
      name: "Spirit",
      title: "Breathe, meditate, focus",
      body: "Guided meditations and breathing exercises to calm down, focus or recover after training.",
      points: ["Guided audio in English and Spanish", "To calm, focus or strengthen", "Counts toward today's missions"],
      alt: "Guided breathing exercise",
    },
  },
  {
    key: "mente",
    color: "#00C2FF",
    icon: <Book />,
    shot: "lector-duo",
    wide: true,
    es: {
      name: "Mente",
      title: "Lee con intención",
      body: "Lleva tus libros a la app y léelos en un lector cómodo. Tus páginas leídas también te hacen subir.",
      points: ["Lector de EPUB y PDF", "A dos páginas en iPad y plegables, como un libro", "Tus páginas cuentan para tus misiones"],
      alt: "Lector a dos páginas en el iPhone Duo abierto",
    },
    en: {
      name: "Mind",
      title: "Read with intent",
      body: "Bring your books into the app and read them in a comfortable reader. The pages you read help you rank up too.",
      points: ["EPUB and PDF reader", "Two pages on iPad and foldables, like a book", "Your pages count toward your missions"],
      alt: "Two-page reader on the open iPhone Duo",
    },
  },
]

const PILLARS_HEAD = {
  es: {
    title: "Cuatro pilares, un solo rango",
    lead: "Lo que haces en cada uno suma al mismo sistema. Fallar en uno se nota en todos.",
  },
  en: {
    title: "Four pillars, one rank",
    lead: "What you do in each one feeds the same system. Slack on one and it shows in all of them.",
  },
}

export function Pillars() {
  const lang = useLang()
  const head = PILLARS_HEAD[lang]
  return (
    <section id="pilares" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionTitle title={head.title} lead={head.lead} />
        <div className="mt-16 grid gap-24 sm:gap-28">
          {PILLARS.map((p, i) => {
            const t = p[lang]
            return (
              <article
                key={p.key}
                className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
              >
                <div>
                  <div className="flex items-center gap-3" style={{ color: p.color }}>
                    <span
                      className="grid place-items-center w-11 h-11 rounded-xl"
                      style={{ background: `${p.color}1F`, boxShadow: `inset 0 0 0 1px ${p.color}55` }}
                    >
                      {p.icon}
                    </span>
                    <span className="font-headline font-bold text-lg">{t.name}</span>
                  </div>
                  <h3 className="mt-5 font-headline font-bold text-white text-3xl sm:text-4xl leading-tight">{t.title}</h3>
                  <p className="mt-4 text-white/65 text-[17px] leading-relaxed max-w-lg">{t.body}</p>
                  <ul className="mt-6 grid gap-3">
                    {t.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-white/85">
                        <span className="mt-0.5" style={{ color: p.color }}>
                          <Check />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-center">
                  <Phone
                    src={shot(lang, p.shot)}
                    alt={t.alt}
                    glow={`${p.color}88`}
                    wide={p.wide}
                    className={p.wide ? "w-full max-w-[560px]" : "w-[230px] sm:w-[270px]"}
                  />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const COMMUNITY = {
  es: {
    title: "Tu personaje. Tu lugar en el ranking.",
    lead: "Elige cómo te ves dentro del sistema y compite con los demás en el ranking semanal, mensual y de siempre.",
    points: ["Avatar al estilo manhwa, a tu medida", "Rankings de 7 días, 30 días y de siempre", "Comparte tus entrenos y logros"],
    altAvatar: "Elige tu manifestación: el avatar",
    altRanking: "Ranking de todo el tiempo",
  },
  en: {
    title: "Your character. Your place on the leaderboard.",
    lead: "Choose how you look inside the system and compete with everyone on the weekly, monthly and all-time leaderboards.",
    points: ["A manhwa-style avatar, made your way", "7-day, 30-day and all-time leaderboards", "Share your workouts and achievements"],
    altAvatar: "Choose your manifestation: the avatar",
    altRanking: "All-time leaderboard",
  },
}

export function Community() {
  const lang = useLang()
  const t = COMMUNITY[lang]
  return (
    <section id="comunidad" className="py-20 sm:py-28 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionTitle title={t.title} lead={t.lead} />
          <ul className="mt-8 grid gap-3 text-white/85">
            {t.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3">
                <span className="mt-0.5 text-pillar-spirit">
                  <Check />
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-4 sm:gap-6 justify-center">
          <Phone src={shot(lang, "avatar")} alt={t.altAvatar} className="w-[160px] sm:w-[230px] mt-12" />
          <Phone
            src={shot(lang, "ranking")}
            alt={t.altRanking}
            glow="rgba(123,104,240,0.5)"
            className="w-[160px] sm:w-[230px]"
          />
        </div>
      </div>
    </section>
  )
}

const PLANS = {
  es: {
    title: "Empieza gratis",
    lead: "Todo el sistema es gratis. Premium quita los límites cuando quieras ir más lejos.",
    freeName: "Gratis",
    freeSub: "Para siempre",
    premiumSub: "Mensual o anual, 7 días gratis",
    free: [
      "Los cuatro pilares, misiones, rangos y ranking",
      "463 ejercicios y hasta 5 propios",
      "3 fotos de comida con IA a la semana (5 tu primera semana) y 1 descripción al día",
      "15 meditaciones guiadas",
      "Tus últimos 12 meses de historial",
    ],
    premium: [
      "Más de 1,300 ejercicios y propios ilimitados",
      "Hasta 10 fotos y 20 descripciones de comida con IA al día",
      "Corrige tus comidas con IA",
      "Coach de nutrición cada domingo",
      "Más de 60 meditaciones guiadas, y las nuevas en cuanto salgan",
      "Historial completo",
    ],
    note: "Premium se contrata dentro de la app, con el precio de tu país. Los 7 días gratis son para quien no lo ha probado; si cancelas antes no se te cobra, y puedes cancelar cuando quieras desde tu cuenta de App Store o Google Play. Los límites de IA son de uso justo; consulta los ",
    terms: "términos",
  },
  en: {
    title: "Start free",
    lead: "The whole system is free. Premium lifts the limits when you want to go further.",
    freeName: "Free",
    freeSub: "Forever",
    premiumSub: "Monthly or yearly, 7 days free",
    free: [
      "All four pillars, missions, ranks and leaderboard",
      "463 exercises and up to 5 of your own",
      "3 AI food photos a week (5 in your first week) and 1 description a day",
      "15 guided meditations",
      "Your last 12 months of history",
    ],
    premium: [
      "Over 1,300 exercises and unlimited custom ones",
      "Up to 10 AI food photos and 20 descriptions a day",
      "Fix your meals with AI",
      "Nutrition coach every Sunday",
      "60+ guided meditations, plus new ones as soon as they're out",
      "Full history",
    ],
    note: "Premium is purchased inside the app, at your country's price. The 7 free days are for people who haven't tried it; cancel before they end and you won't be charged, and you can cancel anytime from your App Store or Google Play account. AI limits are fair-use; see the ",
    terms: "terms",
  },
}

export function Plans() {
  const lang = useLang()
  const t = PLANS[lang]
  return (
    <section id="premium" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionTitle center title={t.title} lead={t.lead} />
        <div className="mt-14 grid md:grid-cols-2 gap-5">
          <div className="plan-card rounded-3xl p-7 sm:p-8">
            <h3 className="font-headline font-bold text-white text-2xl">{t.freeName}</h3>
            <p className="mt-1 text-white/55">{t.freeSub}</p>
            <ul className="mt-7 grid gap-3.5">
              {t.free.map((x) => (
                <li key={x} className="flex items-start gap-3 text-white/80">
                  <span className="mt-0.5 text-white/50">
                    <Check />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="plan-card plan-premium rounded-3xl p-7 sm:p-8">
            <h3 className="font-headline font-bold text-white text-2xl">Premium</h3>
            <p className="mt-1 text-white/55">{t.premiumSub}</p>
            <ul className="mt-7 grid gap-3.5">
              {t.premium.map((x) => (
                <li key={x} className="flex items-start gap-3 text-white">
                  <span className="mt-0.5 text-pillar-fuel">
                    <Check />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-white/45">
          {t.note}
          <a href="/terms" className="underline hover:text-white">
            {t.terms}
          </a>
          .
        </p>
      </div>
    </section>
  )
}

const FAQ = {
  es: {
    title: "Preguntas",
    items: [
      {
        q: "¿Es gratis?",
        a: "Sí. Los cuatro pilares, las misiones, los rangos y el ranking son gratis. Premium suma más ejercicios, más IA de comida y todas las meditaciones, mensual o anual y con 7 días gratis para empezar.",
      },
      {
        q: "¿En qué teléfonos funciona?",
        a: "En iPhone y Android, y también en iPad, tabletas y plegables como el iPhone Duo, el Pixel Fold o el Galaxy Z Fold.",
      },
      {
        q: "¿Necesito internet?",
        a: "Para lo esencial, no. Registras tu entreno y tu comida sin conexión y se sincroniza cuando vuelves a tener internet. La IA de comida sí necesita conexión.",
      },
      {
        q: "¿Qué pasa si dejo de cumplir?",
        a: "Tienes dos días de gracia. Después tu XP empieza a bajar, y con ella tu rango. Una sola misión cumplida lo detiene.",
      },
      {
        q: "¿Mis datos están seguros?",
        a: "Tu información se guarda en tu cuenta. Puedes borrar tu cuenta y todos tus datos cuando quieras desde la app; los detalles están en la política de privacidad.",
      },
    ],
  },
  en: {
    title: "Questions",
    items: [
      {
        q: "Is it free?",
        a: "Yes. The four pillars, missions, ranks and leaderboard are free. Premium adds more exercises, more AI food logging and every meditation, monthly or yearly, with 7 days free to start.",
      },
      {
        q: "Which phones does it work on?",
        a: "iPhone and Android, plus iPad, tablets and foldables like the iPhone Duo, the Pixel Fold or the Galaxy Z Fold.",
      },
      {
        q: "Do I need internet?",
        a: "Not for the essentials. You log your workout and your food offline and it syncs when you're back online. The AI food features do need a connection.",
      },
      {
        q: "What happens if I stop showing up?",
        a: "You get two days of grace. After that your XP starts to drop, and your rank with it. A single completed mission stops it.",
      },
      {
        q: "Is my data safe?",
        a: "Your information is stored in your account. You can delete your account and all your data anytime from the app; the details are in the privacy policy.",
      },
    ],
  },
}

export function Faq() {
  const lang = useLang()
  const t = FAQ[lang]
  return (
    <section id="preguntas" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <SectionTitle center title={t.title} />
        <div className="mt-12 grid gap-3">
          {t.items.map((f) => (
            <details key={f.q} className="faq rounded-2xl px-5 sm:px-6">
              <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer font-headline font-bold text-white text-lg">
                {f.q}
                <span className="faq-chevron text-white/50 shrink-0">
                  <Chevron />
                </span>
              </summary>
              <p className="pb-5 -mt-1 text-white/65 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

const FINAL = {
  es: { h: "Todos empiezan en E.", p: "Descárgala gratis y cumple tu primera misión hoy." },
  en: { h: "Everyone starts at E.", p: "Download it free and complete your first mission today." },
}

export function FinalCta() {
  const t = FINAL[useLang()]
  return (
    <section id="descargar" className="relative py-24 sm:py-32 border-t border-white/[0.06] overflow-hidden">
      <div aria-hidden="true" className="final-aura" />
      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <p className="font-headline font-bold text-[5rem] sm:text-[7rem] leading-none text-[#6B7280]/70">E</p>
        <h2 className="mt-2 font-headline font-bold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">{t.h}</h2>
        <p className="mt-5 text-lg text-white/65">{t.p}</p>
        <StoreButtons className="mt-9 justify-center items-center" />
      </div>
    </section>
  )
}
