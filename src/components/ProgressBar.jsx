const steps = ['Inicio', 'Rol', 'Reto 1', 'Reto 2', 'Reto 3', 'Resultados']

export default function ProgressBar({ current }) {
  const progress = (current / (steps.length - 1)) * 100
  return (
    <div className="rounded-2xl bg-white/90 p-4 shadow-sm">
      <div className="mb-2 flex justify-between text-xs text-slate-500">
        <span>Tu progreso</span><span>{Math.round(progress)}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200">
        <div className="h-2 rounded-full bg-upBlue transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-xs md:grid-cols-6">
        {steps.map((step, i) => <span key={step} className={i <= current ? 'text-upBlue font-semibold' : 'text-slate-400'}>{step}</span>)}
      </div>
    </div>
  )
}
