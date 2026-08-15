# Wąż

Prosta gra zręcznościowa w węża na `<canvas>`. Sterowanie strzałkami lub WASD,
zbieranie punktów, restart po przegranej (przyciskiem albo spacją).

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS. Gra działa w całości w
przeglądarce — bez bazy danych i bez zmiennych środowiskowych.

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja wystartuje na `http://localhost:3000`.

## Struktura

- `lib/gra.ts` — logika gry (ruch węża, kolizje, punktacja) bez odwołań do DOM.
- `components/PlanszaGry.tsx` — rysowanie na canvasie, pętla gry, obsługa klawiatury.
- `components/PanelWyniku.tsx` — wyświetlanie wyniku i rekordu.
- `components/SterowanieDotykowe.tsx` — przyciski kierunków (dotyk, czytniki ekranu).
- `app/api/health/route.ts` — endpoint zdrowia dla dozoru wdrożenia.

## Założenia

Rekord (najlepszy wynik) jest zapisywany w `localStorage` przeglądarki, nie w
bazie danych — opis zadania nie wymagał trwałego zapisu wyników między
urządzeniami ani rankingu graczy, więc pominięto Supabase zgodnie z regułą
dla projektów typu gra.
