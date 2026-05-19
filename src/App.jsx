import { useMemo, useState } from 'react'
import { badges, challenges, metricsBase, roles } from './data/simulationData'
import ProgressBar from './components/ProgressBar'
import DecisionCard from './components/DecisionCard'
import MetricsDashboard from './components/MetricsDashboard'
import Badge from './components/Badge'

const clamp = (n) => Math.max(0, Math.min(100, n))

export default function App() {
  const [screen, setScreen] = useState('home')
  const [role, setRole] = useState(null)
  const [currentChallenge, setCurrentChallenge] = useState(0)
  const [metrics, setMetrics] = useState(metricsBase)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')

  const progressStep = { home: 0, role: 1, simulation: 2 + currentChallenge, final: 5 }[screen]

  const earnedBadges = useMemo(() => badges.filter((b) => score >= b.minScore), [score])

  const handleDecision = (option) => {
    const next = { ...metrics }
    Object.entries(option.effects).forEach(([k, v]) => { next[k] = clamp(next[k] + v) })
    setMetrics(next)
    setScore((s) => s + option.points)
    setFeedback(option.points >= 90 ? '¡Excelente decisión! Priorizaste análisis y liderazgo.' : option.points >= 80 ? '¡Buena decisión! Vas construyendo valor para tu empresa.' : 'Decisión arriesgada: en Administración, analizar datos mejora resultados.')
    if (currentChallenge === challenges.length - 1) setScreen('final')
    else setCurrentChallenge((c) => c + 1)
  }

  const restart = () => {
    setScreen('home'); setRole(null); setCurrentChallenge(0); setMetrics(metricsBase); setScore(0); setFeedback('')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-2xl bg-upNavy p-5 text-white shadow-lg">
          <p className="text-sm opacity-85">Universidad del Pacífico · Simulador didáctico</p>
          <h1 className="text-2xl font-bold md:text-3xl">Reto Administración UP: Toma decisiones, lidera y crea valor</h1>
        </header>

        <ProgressBar current={progressStep} />

        {screen === 'home' && (
          <section className="grid gap-6 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold text-upNavy">¡Bienvenido!</h2>
              <p className="text-slate-600">Vive 3 retos empresariales reales, lidera tu equipo y descubre cómo se forma un/a administrador/a UP.</p>
              <button className="rounded-xl bg-upBlue px-5 py-3 font-semibold text-white hover:bg-blue-700" onClick={() => setScreen('role')}>Iniciar simulación</button>
            </div>
            <div className="rounded-2xl bg-blue-100 p-6 text-upNavy">
              <p className="font-semibold">¿Qué practicarás?</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>✅ Toma de decisiones estratégicas</li><li>✅ Análisis de información y riesgos</li><li>✅ Liderazgo y trabajo en equipo</li><li>✅ Innovación e impacto social</li>
              </ul>
            </div>
          </section>
        )}

        {screen === 'role' && (
          <section className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-upNavy">Elige tu rol gerencial</h2>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
              {roles.map((r) => (
                <button key={r.id} onClick={() => setRole(r)} className={`rounded-xl border p-4 text-left ${role?.id === r.id ? 'border-upBlue bg-blue-50' : 'border-slate-200'}`}>
                  <p className="text-2xl">{r.icon}</p>
                  <p className="mt-2 font-bold text-upNavy">{r.name}</p>
                  <p className="text-sm text-slate-600">{r.description}</p>
                </button>
              ))}
            </div>
            <button disabled={!role} onClick={() => setScreen('simulation')} className="rounded-xl bg-upBlue px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300">Continuar</button>
          </section>
        )}

        {screen === 'simulation' && (
          <section className="space-y-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Rol actual: <span className="font-semibold text-upBlue">{role.name}</span></p>
              <h2 className="text-2xl font-bold text-upNavy">Reto {currentChallenge + 1}: {challenges[currentChallenge].title}</h2>
              <p className="mt-2 text-slate-600">{challenges[currentChallenge].context}</p>
            </div>
            {!!feedback && <div className="rounded-xl bg-emerald-50 p-4 text-emerald-700">{feedback}</div>}
            <div className="grid gap-4 md:grid-cols-3">
              {challenges[currentChallenge].options.map((o) => <DecisionCard key={o.text} option={o} onSelect={() => handleDecision(o)} />)}
            </div>
            <MetricsDashboard metrics={metrics} score={score} />
          </section>
        )}

        {screen === 'final' && (
          <section className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-3xl font-extrabold text-upNavy">Resultados de tu simulación</h2>
            <p className="text-slate-600">{score >= 270 ? '¡Gran desempeño! Tomaste decisiones con visión estratégica.' : '¡Buen trabajo! Con más análisis puedes lograr mayor impacto.'}</p>
            <MetricsDashboard metrics={metrics} score={score} />
            <div className="flex flex-wrap gap-2">{earnedBadges.map((b) => <Badge key={b.id} label={b.label} />)}{earnedBadges.length === 0 && <Badge label="Primer paso completado" />}</div>
            <div className="rounded-xl bg-blue-50 p-4 text-upNavy">En Administración UP desarrollarás liderazgo, análisis de datos y capacidad para crear valor en organizaciones reales.</div>
            <button className="rounded-xl bg-upBlue px-5 py-3 font-semibold text-white" onClick={restart}>Reiniciar simulación</button>
          </section>
        )}
      </div>
    </main>
  )
}
