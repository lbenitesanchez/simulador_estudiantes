export default function DecisionCard({ option, onSelect }) {
  return (
    <button onClick={onSelect} className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-upBlue">
      <p className="font-medium text-slate-800">{option.text}</p>
      <div className="mt-2 flex flex-wrap gap-2 text-xs">
        {Object.entries(option.effects).map(([key, value]) => (
          <span key={key} className={`rounded-full px-2 py-1 ${value > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
            {key}: {value > 0 ? '+' : ''}{value}
          </span>
        ))}
      </div>
    </button>
  )
}
