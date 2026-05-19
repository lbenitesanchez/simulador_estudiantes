export default function Badge({ unlocked }) {
  return (
    <div className={`rounded-xl border p-3 text-sm ${unlocked ? 'border-amber-300 bg-amber-50' : 'border-slate-200 bg-white'}`}>
      <p className="font-semibold text-upNavy">Insignia</p>
      <p className="text-2xl">{unlocked ? '🏅' : '🔒'}</p>
      <p>{unlocked ? 'Líder estratégico' : 'Completa 2 retos para desbloquear'}</p>
    </div>
  )
}
