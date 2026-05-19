const labels = {
  rentabilidad: 'Rentabilidad',
  satisfaccion: 'Satisfacción cliente',
  equipo: 'Trabajo en equipo',
  innovacion: 'Innovación',
  impacto: 'Impacto social',
}

export default function MetricsDashboard({ metrics, score, feedback }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <h3 className="text-lg font-bold text-upNavy">Dashboard de resultados</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {Object.entries(metrics).map(([key, value]) => (
          <div key={key} className="rounded-xl border border-slate-200 p-3">
            <p className="text-xs text-slate-500">{labels[key]}</p>
            <p className="text-xl font-bold text-upBlue">{value}%</p>
            <div className="mt-2 h-2 rounded bg-slate-100">
              <div className="h-2 rounded bg-upBlue" style={{ width: `${value}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 p-4">
        <p className="font-bold text-upNavy">Puntaje acumulado: {score} pts</p>
        <p className="text-sm text-slate-600">{feedback || 'Selecciona una decisión para recibir retroalimentación inmediata.'}</p>
      </div>
    </section>
  )
}
