const labels = {
  rentabilidad: 'Rentabilidad', cliente: 'Satisfacción del cliente', equipo: 'Trabajo en equipo', innovacion: 'Innovación', impacto: 'Impacto social',
}

export default function MetricsDashboard({ metrics, score }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between"><h3 className="font-bold text-upNavy">Dashboard</h3><p className="font-semibold text-upBlue">Puntos: {score}</p></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {Object.entries(metrics).map(([k, v]) => (
          <div key={k} className="rounded-xl border border-slate-200 p-3">
            <p className="text-xs text-slate-500">{labels[k]}</p>
            <p className="text-lg font-bold text-upNavy">{v}%</p>
            <div className="mt-2 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-upBlue" style={{ width: `${v}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  )
}
