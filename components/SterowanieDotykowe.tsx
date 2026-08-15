import type { Kierunek } from "@/lib/gra"

interface WlasciwosciSterowania {
  ustawKierunek: (kierunek: Kierunek) => void
}

// Przyciski dla dotyku i dla czytników ekranu — strzałki klawiatury działają
// równolegle, ale gra bez tego nie miałaby żadnego sterowania na telefonie.
export default function SterowanieDotykowe({ ustawKierunek }: WlasciwosciSterowania) {
  return (
    <div className="grid grid-cols-3 gap-2 w-40" aria-label="Sterowanie wężem">
      <span />
      <button
        type="button"
        onClick={() => ustawKierunek("gora")}
        aria-label="Ruch w górę"
        className="rounded bg-slate-700 py-2 text-center hover:bg-slate-600"
      >
        ↑
      </button>
      <span />
      <button
        type="button"
        onClick={() => ustawKierunek("lewo")}
        aria-label="Ruch w lewo"
        className="rounded bg-slate-700 py-2 text-center hover:bg-slate-600"
      >
        ←
      </button>
      <button
        type="button"
        onClick={() => ustawKierunek("dol")}
        aria-label="Ruch w dół"
        className="rounded bg-slate-700 py-2 text-center hover:bg-slate-600"
      >
        ↓
      </button>
      <button
        type="button"
        onClick={() => ustawKierunek("prawo")}
        aria-label="Ruch w prawo"
        className="rounded bg-slate-700 py-2 text-center hover:bg-slate-600"
      >
        →
      </button>
    </div>
  )
}
