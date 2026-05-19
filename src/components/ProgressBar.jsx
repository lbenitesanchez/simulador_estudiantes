export default function ProgressBar({ current, total }) {
  const width = `${(current / total) * 100}%`
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-semibold text-slate-500">
        <span>Progreso</span>
        <span>{current}/{total} retos</span>
      </div>
      <div className="h-3 rounded-full bg-slate-200">
        <div className="h-3 rounded-full bg-upBlue transition-all duration-500" style={{ width }} />
      </div>
    </div>
  )
}
