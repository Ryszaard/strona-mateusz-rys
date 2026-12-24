import { useEffect, useState } from 'react'

// Początek strony: kim jestem i czym się zajmuję.
// Po prawej moje zdjęcie i okno przeglądarki, w którym strona „buduje się” na żywo
// (kod → szkielet → gotowy projekt → wersja na telefon). Same CSS i trochę JS – lekkie dla słabszych komputerów.

const WORDS = ['przyciągają klientów', 'sprzedają', 'pracują 24/7']

// Przykładowe, wymyślone firmy do animacji
const DEMOS = [
  { name: 'Barber Studio', tag: 'Strzyżenie i broda', cta: 'Zarezerwuj', c1: '#111827', c2: '#f59e0b', emoji: '✂️' },
  { name: 'Kawiarnia Ziarno', tag: 'Kawa, ciasta, śniadania', cta: 'Zobacz menu', c1: '#7c2d12', c2: '#fdba74', emoji: '☕' },
  { name: 'Auto Serwis Max', tag: 'Mechanika i diagnostyka', cta: 'Umów wizytę', c1: '#1e3a8a', c2: '#38bdf8', emoji: '🔧' },
  { name: 'Sklep Lumi', tag: 'Świece i dodatki do domu', cta: 'Do koszyka', c1: '#4c1d95', c2: '#f0abfc', emoji: '🛍️' },
]

const STAGES = ['Piszę kod', 'Układam sekcje', 'Dodaję wygląd', 'Wersja na telefon']

const Arrow = () => (
  <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true"><path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" /></svg>
)

function useReducedMotion() {
  const [r, setR] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    setR(m.matches)
    const f = (e) => setR(e.matches)
    m.addEventListener?.('change', f)
    return () => m.removeEventListener?.('change', f)
  }, [])
  return r
}

function Rotator() {
  const [i, setI] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const t = setInterval(() => setI((x) => (x + 1) % WORDS.length), 2600)
    return () => clearInterval(t)
  }, [reduced])
  return (
    <span className="rotator" aria-live="off">
      <span key={i} className="rotator-word grad-text">{WORDS[i]}</span>
    </span>
  )
}

function Builder() {
  const reduced = useReducedMotion()
  const [stage, setStage] = useState(reduced ? 3 : 0)
  const [demo, setDemo] = useState(0)
  useEffect(() => {
    if (reduced) { setStage(3); return }
    const t = setInterval(() => {
      setStage((s) => {
        if (s === 4) { setDemo((d) => (d + 1) % DEMOS.length); return 0 }
        return s + 1
      })
    }, 1500)
    return () => clearInterval(t)
  }, [reduced])
  const d = DEMOS[demo]
  const st = Math.min(stage, 3)
  return (
    <div className={`builder st-${st}`} style={{ '--c1': d.c1, '--c2': d.c2 }} aria-hidden="true">
      <div className="b-bar">
        <i /><i /><i />
        <span className="b-url">{d.name.toLowerCase().replace(/\s+/g, '-').normalize('NFD').replace(/[\u0300-\u036f]/g, '')}.pl</span>
      </div>
      <div className="b-body">
        <div className="b-code">
          <p><b>&lt;header&gt;</b></p>
          <p className="in">&lt;h1&gt;{d.name}&lt;/h1&gt;</p>
          <p className="in">&lt;a class="btn"&gt;{d.cta}&lt;/a&gt;</p>
          <p><b>&lt;/header&gt;</b></p>
          <p><b>&lt;section</b> id="oferta"<b>&gt;</b></p>
          <p className="in">…</p>
        </div>
        <div className="b-site">
          <div className="b-hero">
            <span className="b-emoji">{d.emoji}</span>
            <strong>{d.name}</strong>
            <em>{d.tag}</em>
            <span className="b-btn">{d.cta}</span>
          </div>
          <div className="b-cards"><span /><span /><span /></div>
        </div>
        <div className="b-phone">
          <div className="b-hero sm">
            <span className="b-emoji">{d.emoji}</span>
            <strong>{d.name}</strong>
            <span className="b-btn">{d.cta}</span>
          </div>
          <div className="b-lines"><span /><span /><span /></div>
        </div>
      </div>
      <div className="b-steps">
        {STAGES.map((s, i) => (
          <span key={s} className={i < st ? 'done' : i === st ? 'now' : ''}>{i < st ? '✓ ' : ''}{s}</span>
        ))}
      </div>
    </div>
  )
}

export default function Intro({ onExplore }) {
  return (
    <section className="intro" id="top">
      <div className="intro-bg" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /><span className="grid-bg" /></div>
      <div className="wrap intro-grid">
        <div className="intro-text">
          <p className="hello"><span className="wave" aria-hidden="true">👋</span> Cześć, jestem Mateusz</p>
          <h1>
            Robię strony i sklepy internetowe, które <Rotator />
          </h1>
          <p className="lead">
            Projektuję i buduję strony oraz sklepy internetowe dla firm – fryzjerów, warsztatów, kawiarni, sklepów i wszystkich, którzy chcą, żeby klienci znaleźli ich w internecie. Każdą stronę robię od zera, sam, więc rozmawiasz bezpośrednio z osobą, która ją tworzy.
          </p>
          <div className="intro-cta">
            <a href="/oferta#zamow" className="btn-primary">Zamów swoją stronę <Arrow /></a>
            <button type="button" onClick={onExplore} className="btn-dark">Zobacz, co robię</button>
          </div>
          <ul className="intro-facts">
            <li><b>od 1190 zł</b><span>cena końcowa</span></li>
            <li><b>Od zera</b><span>bez szablonów</span></li>
            <li><b>Strony i sklepy</b><span>na telefon i komputer</span></li>
          </ul>
        </div>

        <div className="intro-visual">
          <div className="me">
            <span className="me-ring" aria-hidden="true" />
            <img src="/mateusz-760.webp" srcSet="/mateusz-440.webp 440w, /mateusz-760.webp 760w" sizes="(max-width: 900px) 300px, 440px" width="760" height="1013" alt="Mateusz Ryś – projektant stron internetowych" fetchpriority="high" decoding="async" />
            <span className="chip c1" aria-hidden="true">⚡ Szybka strona</span>
            <span className="chip c2" aria-hidden="true">📱 Wersja na telefon</span>
            <span className="chip c3" aria-hidden="true">🔎 Widoczna w Google</span>
            <span className="chip c4" aria-hidden="true">🛒 Sklepy online</span>
          </div>
          <Builder />
        </div>
      </div>
      <button type="button" className="intro-down" onClick={onExplore} aria-label="Przewiń w dół">
        <span />
      </button>
    </section>
  )
}
