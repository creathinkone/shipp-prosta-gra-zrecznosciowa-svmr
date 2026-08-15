interface WlasciwosciPanelu {
  wynik: number
  najlepszyWynik: number
}

export default function PanelWyniku({ wynik, najlepszyWynik }: WlasciwosciPanelu) {
  return (
    <div className="flex gap-6 text-lg" role="status" aria-live="polite">
      <p>
        Wynik: <span className="font-semibold text-emerald-400">{wynik}</span>
      </p>
      <p>
        Rekord: <span className="font-semibold text-emerald-400">{najlepszyWynik}</span>
      </p>
    </div>
  )
}
