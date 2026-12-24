const PACKAGES = [
  { name: 'Strona promocyjna', price: '1190 zł', desc: 'Jedna efektowna, przewijana strona pod konkretną usługę, promocję lub wydarzenie.' },
  { name: 'Strona wizytówka', price: '1990 zł', desc: 'Do 5 podstron, własny projekt graficzny i Wizytówka Google. Najczęściej wybierana.', hot: true },
  { name: 'Strona firmowa', price: 'od 4490 zł', desc: 'Rozbudowana strona do 8 podstron dla firmy, która chce pokazać więcej.' },
  { name: 'Odświeżenie strony', price: 'od 1490 zł', desc: 'Nowy wygląd starej strony, wersja na telefon i szybsze ładowanie.' },
]

const Arrow = () => (
  <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true"><path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" /></svg>
)

export default function Home() {
  return (
    <main id="explore" className="bg-white text-[#0e0f14]">
      <section className="wrap py-24 md:py-32">
        <div className="reveal max-w-2xl">
          <p className="kicker text-mblue">Oferta</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.02em] md:text-6xl">Wybierz, od czego zaczynamy.</h2>
          <p className="mt-5 text-[16px] font-light leading-relaxed text-[#5c6070] md:text-[18px]">
            Każdą stronę i każdy sklep projektuję od zera, pod Twoją firmę. Ceny są końcowe i ustalamy je przed rozpoczęciem pracy.
          </p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((p) => (
            <a
              key={p.name}
              href="/oferta#cennik"
              className={`reveal group relative flex flex-col rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 ${
                p.hot ? 'border-mblue/40 bg-white shadow-[0_30px_60px_-28px_rgba(91,61,245,0.35)]' : 'border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(16,18,30,0.04),0_12px_32px_-16px_rgba(16,18,30,0.12)] hover:shadow-[0_22px_48px_-20px_rgba(91,61,245,0.28)]'
              }`}
            >
              {p.hot && <span className="absolute -top-3 left-6 rounded-full bg-mblue px-3 py-1 text-[11px] font-semibold">Najczęściej wybierana</span>}
              <span className="text-[15px] font-semibold">{p.name}</span>
              <span className="mt-3 text-3xl font-bold tracking-tight">{p.price}</span>
              <span className="mt-3 flex-1 text-[14px] font-light leading-relaxed text-[#5c6070]">{p.desc}</span>
              <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-mblue">
                Szczegóły <Arrow />
              </span>
            </a>
          ))}
        </div>
        <a href="/sklep-internetowy" className="reveal shop-banner">
          <span className="new">Nowość</span>
          <div>
            <h3>Sklepy internetowe</h3>
            <p>Chcesz sprzedawać online? Zrobię Ci prosty, nowoczesny sklep: klient wybiera produkt, płaci online i zamawia dostawę, a Ty sam dodajesz nowe produkty.</p>
            <div className="tags"><span>BLIK, karta, przelew</span><span>Paczkomaty i kurier</span><span>Wygodny na telefonie</span><span>Prosty panel</span></div>
            <div className="price"><b>od 4990 zł</b><em>Zobacz szczegóły <Arrow /></em></div>
          </div>
          <div className="sb-mock" aria-hidden="true">
            <div className="win"><div className="bar"><i /><i /><i /></div>
              <div className="grid"><div className="prod"><span />Bluza<b>149 zł</b></div><div className="prod"><span />Świeca<b>59 zł</b></div><div className="prod"><span />Kubek<b>39 zł</b></div></div>
            </div>
            <div className="cart"><p><span>Koszyk (2)</span><span>208 zł</span></p><p><span>Dostawa</span><span>Paczkomat</span></p><div className="pay">Zapłać BLIK</div></div>
          </div>
        </a>
      </section>

      <section className="border-t border-black/[0.06] bg-[#f7f7fa]">
        <div className="wrap grid items-center gap-10 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
          <div className="reveal">
            <p className="kicker text-mblue">Jak to działa</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.02em] md:text-5xl">Ty opisujesz pomysł.<br />Ja buduję stronę.</h2>
            <p className="mt-5 max-w-xl text-[16px] font-light leading-relaxed text-[#5c6070]">
              Wypełniasz krótki formularz: dane firmy, logo, inspiracje i kolory. Ustalamy szczegóły i cenę, a Ty dostajesz gotową stronę, którą sam umieszczasz w internecie.
            </p>
          </div>
          <div className="reveal flex flex-col gap-3">
            <a href="/oferta#zamow" className="btn-primary">Opisz swoją stronę <Arrow /></a>
            <a href="/oferta" className="btn-dark">Pełna oferta, realizacje i o mnie</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/[0.06] py-10 text-[12px] leading-relaxed text-[#7a7f8f]">
        <div className="wrap grid gap-6 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-[14px] font-semibold text-[#0e0f14]">Mateusz Ryś – Strony i sklepy internetowe</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              <a className="hover:text-[#0e0f14]" href="/oferta">Oferta</a>
              <a className="hover:text-[#0e0f14]" href="/oferta#kontakt">Kontakt</a>
              <a className="hover:text-[#0e0f14]" href="/polityka-prywatnosci">Polityka prywatności</a>
            </p>
          </div>
          <p>Projektuję i buduję strony internetowe dla firm. Ceny końcowe, bez VAT.</p>
        </div>
      </footer>
    </main>
  )
}
