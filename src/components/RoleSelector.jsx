export default function RoleSelector({ roles, selectedRole, onSelect, onContinue }) {
  return (
    <section className="rounded-3xl bg-white p-8 shadow-lg">
      <h2 className="text-3xl font-extrabold text-upNavy">Elige tu rol gerencial</h2>
      <p className="mt-2 text-slate-600">Selecciona el rol con el que quieres vivir el reto empresarial.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {roles.map((role) => (
          <button key={role.id} onClick={() => onSelect(role)} className={`rounded-2xl border p-4 text-left ${selectedRole?.id === role.id ? 'border-upBlue bg-blue-50' : 'border-slate-200 bg-white'}`}>
            <p className="text-lg font-bold text-upNavy">{role.name}</p>
            <p className="mt-2 text-sm text-slate-600">{role.focus}</p>
          </button>
        ))}
      </div>
      <button disabled={!selectedRole} onClick={onContinue} className="mt-6 rounded-full bg-upBlue px-8 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300">Continuar</button>
    </section>
  )
}
