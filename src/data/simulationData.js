export const initialMetrics = {
  rentabilidad: 50,
  satisfaccion: 50,
  equipo: 50,
  innovacion: 50,
  impacto: 50,
}

export const roles = [
  { id: 'general', name: 'Gerente general', focus: 'Estrategia global y decisiones integrales.' },
  { id: 'marketing', name: 'Gerente de marketing', focus: 'Conoce al cliente y comunica valor.' },
  { id: 'finanzas', name: 'Gerente de finanzas', focus: 'Evalúa inversiones, costos y riesgos.' },
  { id: 'operaciones', name: 'Gerente de operaciones', focus: 'Mejora procesos y calidad del servicio.' },
  { id: 'talento', name: 'Gerente de talento humano', focus: 'Potencia equipos, cultura y liderazgo.' },
]

export const challenges = [
  {
    id: 1,
    title: 'Lanzamiento de bebida natural para escolares',
    description: 'Tu equipo tiene 4 semanas para lanzar un producto saludable y atractivo para jóvenes en Lima.',
    options: [
      {
        id: '1a',
        title: 'Investigación rápida con estudiantes',
        text: 'Realizar encuestas en 3 colegios para definir sabor, precio y empaque.',
        effects: { rentabilidad: 3, satisfaccion: 8, equipo: 2, innovacion: 4, impacto: 2 },
        feedback: '¡Buena decisión! Usaste análisis de datos y enfoque en cliente.',
        points: 120,
      },
      {
        id: '1b',
        title: 'Campaña fuerte en redes',
        text: 'Invertir casi todo el presupuesto en influencers escolares.',
        effects: { rentabilidad: -2, satisfaccion: 4, equipo: 0, innovacion: 2, impacto: 1 },
        feedback: 'Buena visibilidad, pero faltó validar datos antes de invertir.',
        points: 70,
      },
      {
        id: '1c',
        title: 'Copiar un producto existente',
        text: 'Lanzar rápido con una fórmula casi igual a la competencia.',
        effects: { rentabilidad: 1, satisfaccion: -5, equipo: -2, innovacion: -6, impacto: -2 },
        feedback: 'Rápido, sí; estratégico, no. La innovación y reputación bajaron.',
        points: 25,
      },
    ],
  },
  {
    id: 2,
    title: 'Caída de ventas en el segundo mes',
    description: 'Las ventas bajaron 18%. Debes ajustar la estrategia sin perder al equipo.',
    options: [
      { id: '2a', title: 'Promociones + capacitación comercial', text: 'Aplicar descuentos temporales y entrenar al equipo de ventas.', effects: { rentabilidad: 2, satisfaccion: 4, equipo: 6, innovacion: 2, impacto: 1 }, feedback: 'Excelente balance entre resultados y liderazgo de personas.', points: 110 },
      { id: '2b', title: 'Reducir personal de inmediato', text: 'Disminuir costos despidiendo parte del equipo comercial.', effects: { rentabilidad: 4, satisfaccion: -4, equipo: -8, innovacion: -2, impacto: -3 }, feedback: 'Mejoró caja en corto plazo, pero dañó cultura y servicio.', points: 45 },
      { id: '2c', title: 'Escuchar clientes y rediseñar propuesta', text: 'Hacer focus groups y ajustar propuesta de valor.', effects: { rentabilidad: 3, satisfaccion: 7, equipo: 3, innovacion: 6, impacto: 2 }, feedback: 'Muy bien. Pensamiento estratégico + orientación al mercado.', points: 130 },
    ],
  },
  {
    id: 3,
    title: 'Escalar con impacto social',
    description: 'Una municipalidad propone alianza para vender en ferias escolares sostenibles.',
    options: [
      { id: '3a', title: 'Aceptar alianza con plan sostenible', text: 'Medir impacto y crear metas de reciclaje y empleo juvenil.', effects: { rentabilidad: 4, satisfaccion: 5, equipo: 4, innovacion: 5, impacto: 10 }, feedback: '¡Decisión sobresaliente! Creaste valor económico y social.', points: 150 },
      { id: '3b', title: 'Priorizar solo crecimiento rápido', text: 'Expandirse sin protocolos ambientales para ganar volumen.', effects: { rentabilidad: 6, satisfaccion: -2, equipo: 1, innovacion: 0, impacto: -8 }, feedback: 'Creciste, pero con riesgo reputacional y bajo impacto social.', points: 60 },
      { id: '3c', title: 'Postergar la expansión', text: 'Mantener operación actual por temor al riesgo.', effects: { rentabilidad: -2, satisfaccion: 0, equipo: 1, innovacion: -3, impacto: 0 }, feedback: 'Evitaste riesgos, pero perdiste una oportunidad estratégica.', points: 40 },
    ],
  },
]
