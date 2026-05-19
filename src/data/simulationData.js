export const metricsBase = {
  rentabilidad: 50,
  cliente: 50,
  equipo: 50,
  innovacion: 50,
  impacto: 50,
}

export const roles = [
  { id: 'general', name: 'Gerente general', icon: '🎯', description: 'Define la estrategia integral y alinea a todas las áreas.' },
  { id: 'marketing', name: 'Gerente de marketing', icon: '📣', description: 'Conecta con los clientes y posiciona propuestas de valor.' },
  { id: 'finanzas', name: 'Gerente de finanzas', icon: '💹', description: 'Analiza números para decidir inversiones y cuidar recursos.' },
  { id: 'operaciones', name: 'Gerente de operaciones', icon: '⚙️', description: 'Optimiza procesos para entregar resultados de calidad.' },
  { id: 'talento', name: 'Gerente de talento humano', icon: '🤝', description: 'Motiva equipos, desarrolla personas y fortalece la cultura.' },
]

export const challenges = [
  {
    id: 1,
    title: 'Lanzamiento del nuevo producto juvenil',
    context: 'Tu empresa peruana lanzará una bebida funcional para estudiantes. ¿Qué prioridad eliges primero?',
    options: [
      { text: 'Hacer campaña con influencers escolares', effects: { cliente: 16, innovacion: 12, rentabilidad: -4, impacto: 4 }, points: 85 },
      { text: 'Validar producto con pruebas piloto en colegios', effects: { cliente: 10, innovacion: 8, equipo: 6, rentabilidad: 4 }, points: 95 },
      { text: 'Reducir presupuesto de lanzamiento', effects: { rentabilidad: 10, cliente: -8, innovacion: -6 }, points: 70 },
    ],
  },
  {
    id: 2,
    title: 'Baja de ventas en el primer mes',
    context: 'Las ventas no despegan. El equipo necesita una decisión rápida y estratégica.',
    options: [
      { text: 'Ajustar precios y ofrecer combos estudiantiles', effects: { rentabilidad: 8, cliente: 12, impacto: 5 }, points: 90 },
      { text: 'Capacitar al equipo comercial antes de escalar', effects: { equipo: 14, rentabilidad: 5, cliente: 6 }, points: 92 },
      { text: 'Mantener todo igual y esperar', effects: { rentabilidad: -8, cliente: -10, equipo: -5 }, points: 55 },
    ],
  },
  {
    id: 3,
    title: 'Crecimiento con impacto social',
    context: 'Puedes crecer rápido, pero también generar valor para la comunidad. ¿Qué camino tomas?',
    options: [
      { text: 'Programa de reciclaje y empleabilidad juvenil', effects: { impacto: 15, cliente: 8, innovacion: 10, rentabilidad: -2 }, points: 98 },
      { text: 'Expandir puntos de venta en distritos estratégicos', effects: { rentabilidad: 12, cliente: 8, equipo: 5 }, points: 88 },
      { text: 'Enfocarse solo en reducir costos internos', effects: { rentabilidad: 10, equipo: -6, impacto: -8 }, points: 68 },
    ],
  },
]

export const badges = [
  { id: 'analitico', label: 'Mente Analítica', minScore: 240 },
  { id: 'lider', label: 'Líder Colaborativo', minScore: 270 },
  { id: 'estratega', label: 'Estratega UP', minScore: 290 },
]
