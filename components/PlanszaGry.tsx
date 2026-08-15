"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  Kierunek,
  ROZMIAR_SIATKI,
  StanGry,
  czyZmianaKierunkuDozwolona,
  krokGry,
  stworzStanPoczatkowy,
} from "@/lib/gra"
import PanelWyniku from "./PanelWyniku"
import SterowanieDotykowe from "./SterowanieDotykowe"

const ROZMIAR_KOMORKI = 20
const KROK_CO_MS = 110
const KLUCZ_REKORDU = "waz-najlepszy-wynik"

const KLAWISZE_KIERUNKOW: Record<string, Kierunek> = {
  ArrowUp: "gora",
  ArrowDown: "dol",
  ArrowLeft: "lewo",
  ArrowRight: "prawo",
  w: "gora",
  s: "dol",
  a: "lewo",
  d: "prawo",
}

function narysujPlansze(ctx: CanvasRenderingContext2D, stan: StanGry) {
  const rozmiarPx = ROZMIAR_SIATKI * ROZMIAR_KOMORKI
  ctx.fillStyle = "#1e293b"
  ctx.fillRect(0, 0, rozmiarPx, rozmiarPx)

  ctx.fillStyle = "#f87171"
  ctx.fillRect(
    stan.jedzenie.x * ROZMIAR_KOMORKI,
    stan.jedzenie.y * ROZMIAR_KOMORKI,
    ROZMIAR_KOMORKI,
    ROZMIAR_KOMORKI,
  )

  stan.waz.forEach((segment, indeks) => {
    ctx.fillStyle = indeks === 0 ? "#34d399" : "#10b981"
    ctx.fillRect(
      segment.x * ROZMIAR_KOMORKI + 1,
      segment.y * ROZMIAR_KOMORKI + 1,
      ROZMIAR_KOMORKI - 2,
      ROZMIAR_KOMORKI - 2,
    )
  })
}

export default function PlanszaGry() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stan, setStan] = useState<StanGry>(() => stworzStanPoczatkowy())
  const [najlepszyWynik, setNajlepszyWynik] = useState(0)
  // Kierunek czekający na najbliższy krok gry — bez tego dwie zmiany kierunku
  // w jednej klatce mogłyby zawrócić węża prosto w jego własny ogon.
  const oczekujacyKierunek = useRef<Kierunek>("prawo")

  useEffect(() => {
    const zapisany = window.localStorage.getItem(KLUCZ_REKORDU)
    if (zapisany) setNajlepszyWynik(Number(zapisany))
  }, [])

  const rozpocznijPonownie = useCallback(() => {
    oczekujacyKierunek.current = "prawo"
    setStan(stworzStanPoczatkowy())
  }, [])

  const ustawKierunek = useCallback((kierunek: Kierunek) => {
    if (czyZmianaKierunkuDozwolona(oczekujacyKierunek.current, kierunek)) {
      oczekujacyKierunek.current = kierunek
    }
  }, [])

  useEffect(() => {
    function naKlawisz(zdarzenie: KeyboardEvent) {
      if (zdarzenie.key === " " && stan.zakonczona) {
        zdarzenie.preventDefault()
        rozpocznijPonownie()
        return
      }
      const kierunek = KLAWISZE_KIERUNKOW[zdarzenie.key]
      if (kierunek) {
        zdarzenie.preventDefault()
        ustawKierunek(kierunek)
      }
    }
    window.addEventListener("keydown", naKlawisz)
    return () => window.removeEventListener("keydown", naKlawisz)
  }, [stan.zakonczona, rozpocznijPonownie, ustawKierunek])

  useEffect(() => {
    if (stan.zakonczona && stan.wynik > najlepszyWynik) {
      setNajlepszyWynik(stan.wynik)
      window.localStorage.setItem(KLUCZ_REKORDU, String(stan.wynik))
    }
  }, [stan.zakonczona, stan.wynik, najlepszyWynik])

  useEffect(() => {
    if (stan.zakonczona) return

    let uplynioCzasu = 0
    let poprzedniCzas = performance.now()
    let idAnimacji: number

    const petla = (czas: number) => {
      uplynioCzasu += czas - poprzedniCzas
      poprzedniCzas = czas
      if (uplynioCzasu >= KROK_CO_MS) {
        uplynioCzasu = 0
        setStan((poprzedniStan) => krokGry({ ...poprzedniStan, kierunek: oczekujacyKierunek.current }))
      }
      idAnimacji = requestAnimationFrame(petla)
    }
    idAnimacji = requestAnimationFrame(petla)
    return () => cancelAnimationFrame(idAnimacji)
  }, [stan.zakonczona])

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (ctx) narysujPlansze(ctx, stan)
  }, [stan])

  const rozmiarPx = ROZMIAR_SIATKI * ROZMIAR_KOMORKI

  return (
    <div className="flex flex-col items-center gap-4">
      <PanelWyniku wynik={stan.wynik} najlepszyWynik={najlepszyWynik} />
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={rozmiarPx}
          height={rozmiarPx}
          role="img"
          aria-label={`Plansza gry w węża, wynik ${stan.wynik}`}
          className="rounded border border-slate-700"
        />
        {stan.zakonczona && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900/80 text-center">
            <p className="text-xl font-semibold">Koniec gry — wynik {stan.wynik}</p>
            <button
              type="button"
              onClick={rozpocznijPonownie}
              className="rounded bg-emerald-500 px-4 py-2 font-medium text-slate-900 hover:bg-emerald-400"
            >
              Zagraj ponownie
            </button>
          </div>
        )}
      </div>
      <SterowanieDotykowe ustawKierunek={ustawKierunek} />
      <p className="text-sm text-slate-400">
        Sterowanie: strzałki lub WASD. Spacja restartuje po przegranej.
      </p>
    </div>
  )
}
