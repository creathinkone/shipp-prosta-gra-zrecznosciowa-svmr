import PlanszaGry from "@/components/PlanszaGry"

export default function StronaGlowna() {
  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold">Wąż</h1>
      <PlanszaGry />
    </div>
  )
}
