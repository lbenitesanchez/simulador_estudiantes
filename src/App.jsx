import { useMemo, useState } from 'react'
import HomeScreen from './components/HomeScreen'
import RoleSelector from './components/RoleSelector'
import SimulationScreen from './components/SimulationScreen'
import MetricsDashboard from './components/MetricsDashboard'
import ProgressBar from './components/ProgressBar'
import Badge from './components/Badge'
import FinalScreen from './components/FinalScreen'
import { challenges, initialMetrics, roles } from './data/simulationData'

const clamp = (n) => Math.max(0, Math.min(100, n))

export default function App() {
  const [stage, setStage] = useState('home')
  const [selectedRole, setSelectedRole] = useState(null)
  const [metrics, setMetrics] = useState(initialMetrics)
  const [score, setScore] = useState(0)
  const [challengeIndex, setChallengeIndex] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [selectedOption, setSelectedOption] = useState(null)

  const challenge = challenges[challengeIndex]
  const progressCurrent = useMemo(() => Math.min(challengeIndex + (stage === 'final' ? 1 : 0), challenges.length), [challengeIndex, stage])

  const handleChoose = (option) => {
    setSelectedOption(option)
    setScore((prev) => prev + option.points)
    setMetrics((prev) => {
      const updated = { ...prev }
      Object.entries(option.effects).forEach(([key, value]) => {
        updated[key] = clamp(updated[key] + value)
      })
      return updated
    })
    setFeedback(option.feedback)

    setTimeout(() => {
      const next = challengeIndex + 1
      if (next >= challenges.length) {
        setStage('final')
      } else {
        setChallengeIndex(next)
        setSelectedOption(null)
      }
    }, 650)
  }

  const restart = () => {
    setStage('home')
    setSelectedRole(null)
    setMetrics(initialMetrics)
    setScore(0)
    setChallengeIndex(0)
    setFeedback('')
    setSelectedOption(null)
  }

  const finalFeedback = score >= 350
    ? '¡Excelente desempeño! Usaste pensamiento estratégico, liderazgo y análisis de datos como un verdadero administrador UP.'
    : score >= 240
      ? '¡Vas por buen camino! Fortalece tus decisiones de largo plazo para lograr más impacto.'
      : 'Buen inicio. En Administración aprenderás a mejorar tus decisiones con herramientas de gestión y trabajo en equipo.'

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-2xl bg-upNavy px-6 py-4 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-lg font-bold">Reto Administración UP</h1>
            <div className="rounded-full bg-white/10 px-4 py-1 text-sm">Puntos: {score}</div>
          </div>
        </header>

        {stage === 'home' && <HomeScreen onStart={() => setStage('role')} />}
        {stage === 'role' && (
          <RoleSelector
            roles={roles}
            selectedRole={selectedRole}
            onSelect={setSelectedRole}
            onContinue={() => setStage('simulation')}
          />
        )}
        {stage === 'simulation' && challenge && (
          <>
            <SimulationScreen challenge={challenge} onChoose={handleChoose} selectedOption={selectedOption} />
            <div className="grid gap-4 lg:grid-cols-[3fr_1fr]">
              <MetricsDashboard metrics={metrics} score={score} feedback={feedback} />
              <div className="space-y-4">
                <div className="rounded-2xl bg-white p-4 shadow-sm"><ProgressBar current={progressCurrent} total={challenges.length} /></div>
                <Badge unlocked={score >= 200} />
                <div className="rounded-2xl bg-white p-4 text-sm text-slate-600 shadow-sm">
                  <p className="font-semibold text-upNavy">Rol activo:</p>
                  <p>{selectedRole?.name}</p>
                </div>
              </div>
            </div>
          </>
        )}
        {stage === 'final' && <FinalScreen score={score} feedback={finalFeedback} onRestart={restart} />}
      </div>
    </main>
  )
}
