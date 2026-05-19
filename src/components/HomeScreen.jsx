export default function HomeScreen({ onStart }) {
  return (
    <section className="rounded-3xl bg-white p-8 shadow-lg">
      <p className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-upBlue">Simulador didáctico | Universidad del Pacífico</p>
      <h1 className="mt-4 text-4xl font-extrabold leading-tight text-upNavy">Reto Administración UP: Toma decisiones, lidera y crea valor</h1>
      <p className="mt-4 max-w-2xl text-slate-600">¡Bienvenido! Vive una experiencia empresarial realista, aprende jugando y descubre cómo Administración transforma organizaciones.</p>
      <button onClick={onStart} className="mt-8 rounded-full bg-upBlue px-8 py-3 font-semibold text-white hover:bg-blue-700">Iniciar simulación</button>
    </section>
  )
}
