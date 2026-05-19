import DecisionCard from './DecisionCard'

export default function SimulationScreen({ challenge, onChoose, selectedOption }) {
  return (
    <section className="rounded-3xl bg-white p-8 shadow-lg">
      <h2 className="text-3xl font-extrabold text-upNavy">Escenario {challenge.id}: {challenge.title}</h2>
      <p className="mt-2 text-slate-600">{challenge.description}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {challenge.options.map((option) => (
          <DecisionCard key={option.id} option={option} selected={selectedOption?.id === option.id} onSelect={onChoose} />
        ))}
      </div>
    </section>
  )
}
