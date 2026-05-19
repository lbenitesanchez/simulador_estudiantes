export default function DecisionCard({ option, onSelect, selected }) {
  return (
    <button
      onClick={() => onSelect(option)}
      className={`w-full rounded-2xl border p-4 text-left transition ${selected ? 'border-upBlue bg-blue-50 shadow-md' : 'border-slate-200 bg-white hover:border-blue-300'}`}
    >
      <h4 className="font-bold text-upNavy">{option.title}</h4>
      <p className="mt-1 text-sm text-slate-600">{option.text}</p>
      <p className="mt-3 text-xs font-semibold text-upBlue">+{option.points} puntos posibles</p>
    </button>
  )
}
