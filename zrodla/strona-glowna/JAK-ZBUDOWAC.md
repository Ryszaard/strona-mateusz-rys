# Strona główna (o mnie) – źródła

Strona główna mateuszrys.pl jest zbudowana z tych plików (React + GSAP + Tailwind, Vite).

```bash
cd zrodla/strona-glowna
npm install
npx vite build
# skopiuj wynik do strony:
rm -rf ../../assets && cp -r dist/assets ../../assets && cp dist/index.html ../../index.html
rm -f ../../assets/inter-*.woff2
python3 ../../narzedzia/aktualizuj_naglowki.py
```

- Teksty: `src/ui/Intro.jsx` (początek: o mnie, zdjęcie, animacja budowania strony), `src/ui/Home.jsx` (oferta niżej), tłumaczenia EN: `src/i18n.js`. Style początku: koniec `src/index.css`.
- Dawna strona główna (oferta, cennik, formularz) jest teraz w `oferta.html` (adres /oferta).
