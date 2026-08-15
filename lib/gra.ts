// Czysta logika gry w węża — bez odwołań do DOM/canvasu, żeby dało się ją
// przetestować i czytać niezależnie od warstwy rysowania.

export type Punkt = { x: number; y: number }

export type Kierunek = "gora" | "dol" | "lewo" | "prawo"

export interface StanGry {
  waz: Punkt[]
  jedzenie: Punkt
  kierunek: Kierunek
  wynik: number
  zakonczona: boolean
}

export const ROZMIAR_SIATKI = 20

const PRZESUNIECIA: Record<Kierunek, Punkt> = {
  gora: { x: 0, y: -1 },
  dol: { x: 0, y: 1 },
  lewo: { x: -1, y: 0 },
  prawo: { x: 1, y: 0 },
}

// Kierunek przeciwny do obecnego jest zablokowany — inaczej wąż mógłby
// zawrócić w samego siebie w jednej klatce, zanim zdąży się przesunąć.
const PRZECIWNE_KIERUNKI: Record<Kierunek, Kierunek> = {
  gora: "dol",
  dol: "gora",
  lewo: "prawo",
  prawo: "lewo",
}

export function czyZmianaKierunkuDozwolona(obecny: Kierunek, nowy: Kierunek): boolean {
  return PRZECIWNE_KIERUNKI[obecny] !== nowy
}

function losowaPozycja(zajete: Punkt[]): Punkt {
  let pozycja: Punkt
  do {
    pozycja = {
      x: Math.floor(Math.random() * ROZMIAR_SIATKI),
      y: Math.floor(Math.random() * ROZMIAR_SIATKI),
    }
  } while (zajete.some((p) => p.x === pozycja.x && p.y === pozycja.y))
  return pozycja
}

export function stworzStanPoczatkowy(): StanGry {
  const waz: Punkt[] = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ]
  return {
    waz,
    jedzenie: losowaPozycja(waz),
    kierunek: "prawo",
    wynik: 0,
    zakonczona: false,
  }
}

export function krokGry(stan: StanGry): StanGry {
  if (stan.zakonczona) return stan

  const glowa = stan.waz[0]
  const ruch = PRZESUNIECIA[stan.kierunek]
  const nowaGlowa: Punkt = { x: glowa.x + ruch.x, y: glowa.y + ruch.y }

  const uderzylWSciane =
    nowaGlowa.x < 0 || nowaGlowa.y < 0 || nowaGlowa.x >= ROZMIAR_SIATKI || nowaGlowa.y >= ROZMIAR_SIATKI
  const uderzylWSiebie = stan.waz.some((p) => p.x === nowaGlowa.x && p.y === nowaGlowa.y)

  if (uderzylWSciane || uderzylWSiebie) {
    return { ...stan, zakonczona: true }
  }

  const zjadlJedzenie = nowaGlowa.x === stan.jedzenie.x && nowaGlowa.y === stan.jedzenie.y
  const nowyWaz = [nowaGlowa, ...stan.waz]
  if (!zjadlJedzenie) {
    nowyWaz.pop()
  }

  return {
    ...stan,
    waz: nowyWaz,
    jedzenie: zjadlJedzenie ? losowaPozycja(nowyWaz) : stan.jedzenie,
    wynik: zjadlJedzenie ? stan.wynik + 1 : stan.wynik,
  }
}
