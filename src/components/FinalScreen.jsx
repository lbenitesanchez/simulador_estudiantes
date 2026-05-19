export default function FinalScreen({ score, feedback, onRestart }) {
  return (
    <section className="rounded-3xl bg-white p-8 shadow-lg">
      <h2 className="text-4xl font-extrabold text-upNavy">¡Reto completado!</h2>
      <p className="mt-2 text-slate-600">Tu resultado final fue:</p>
      <p className="mt-2 text-5xl font-black text-upBlue">{score} puntos</p>
      <p className="mt-5 rounded-xl bg-blue-50 p-4 text-slate-700">{feedback}</p>
      <p className="mt-5 text-upNavy">En Administración UP aprenderás a liderar equipos, analizar información y crear valor real para el Perú.</p>
      <button onClick={onRestart} className="mt-8 rounded-full border-2 border-upBlue px-8 py-3 font-semibold text-upBlue hover:bg-blue-50">Reiniciar simulación</button>
    </section>
  )
}
