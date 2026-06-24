import { useState } from 'react'
import { derivar } from '../utils/mathEngine'

const REGLAS = [
  {
    nombre: 'Regla de la potencia',
    formula: "d/dx [xⁿ] = n·xⁿ⁻¹",
    descripcion: 'La derivada de xⁿ es n multiplicado por x elevado a n−1.',
    ejemplos: [
      { fn: 'x^3', resultado: '3x²' },
      { fn: 'x^5', resultado: '5x⁴' },
      { fn: 'x^(1/2)', resultado: '1/(2√x)' },
      { fn: 'x^-2', resultado: '-2x⁻³' },
    ],
  },
  {
    nombre: 'Regla del producto',
    formula: "(f·g)' = f'g + fg'",
    descripcion: 'La derivada del producto de dos funciones.',
    ejemplos: [
      { fn: 'x^2 * sin(x)', resultado: '2x·sin(x) + x²·cos(x)' },
      { fn: 'x * e^x', resultado: 'eˣ + x·eˣ' },
      { fn: 'x^3 * log(x)', resultado: '3x²·ln(x) + x²' },
    ],
  },
  {
    nombre: 'Regla de la cadena',
    formula: "(f∘g)' = f'(g)·g'",
    descripcion: 'La derivada de una función compuesta.',
    ejemplos: [
      { fn: 'sin(x^2)', resultado: '2x·cos(x²)' },
      { fn: 'e^(2*x)', resultado: '2·e²ˣ' },
      { fn: '(x^2+1)^3', resultado: '6x·(x²+1)²' },
    ],
  },
  {
    nombre: 'Regla del cociente',
    formula: "(f/g)' = (f'g − fg')/g²",
    descripcion: 'La derivada del cociente de dos funciones.',
    ejemplos: [
      { fn: 'sin(x)/x', resultado: '(x·cos(x)−sin(x))/x²' },
      { fn: 'x^2/(x+1)', resultado: '(x²+2x)/(x+1)²' },
    ],
  },
  {
    nombre: 'Funciones trigonométricas',
    formula: "d/dx sin(x) = cos(x)",
    descripcion: 'Derivadas de las funciones trigonométricas básicas.',
    ejemplos: [
      { fn: 'sin(x)', resultado: 'cos(x)' },
      { fn: 'cos(x)', resultado: '-sin(x)' },
      { fn: 'tan(x)', resultado: '1/cos²(x)' },
      { fn: 'sin(2*x)', resultado: '2·cos(2x)' },
    ],
  },
  {
    nombre: 'Función exponencial',
    formula: "d/dx eˣ = eˣ",
    descripcion: 'La función exponencial es su propia derivada.',
    ejemplos: [
      { fn: 'e^x', resultado: 'eˣ' },
      { fn: 'e^(3*x)', resultado: '3·e³ˣ' },
      { fn: '2^x', resultado: '2ˣ·ln(2)' },
    ],
  },
]

export default function DerivativeRules() {
  const [seleccionada, setSeleccionada] = useState(0)
  const [fnPersonalizada, setFnPersonalizada] = useState('')
  const [resultadoPersonalizado, setResultadoPersonalizado] = useState('')

  const calcularPersonalizada = () => {
    if (!fnPersonalizada.trim()) return
    const d = derivar(fnPersonalizada)
    setResultadoPersonalizado(d || 'No se pudo derivar')
  }

  const regla = REGLAS[seleccionada]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {REGLAS.map((r, i) => (
          <button
            key={i}
            onClick={() => setSeleccionada(i)}
            className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
              seleccionada === i
                ? 'bg-purple-100 border-purple-300 text-purple-800'
                : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-purple-50 hover:border-purple-200'
            }`}
          >
            <p className="font-medium">{r.nombre}</p>
            <p className="font-mono text-purple-600 mt-0.5">{r.formula}</p>
          </button>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
        <div>
          <h3 className="text-sm font-medium text-gray-800">{regla.nombre}</h3>
          <p className="text-xs text-gray-500 mt-1">{regla.descripcion}</p>
          <p className="text-sm font-mono text-purple-700 mt-2 bg-purple-50 px-3 py-1.5 rounded-lg inline-block">
            {regla.formula}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Ejemplos</p>
          {regla.ejemplos.map((e, i) => (
            <div key={i} className="flex justify-between items-center py-1.5 border-b border-gray-100 last:border-0">
              <span className="text-sm font-mono text-gray-700">f(x) = {e.fn}</span>
              <span className="text-sm font-mono text-blue-600">f'(x) = {e.resultado}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Calculadora de derivadas</p>
        <div className="flex gap-2">
          <span className="text-sm text-gray-500 font-mono self-center">f(x) =</span>
          <input
            type="text"
            value={fnPersonalizada}
            onChange={e => setFnPersonalizada(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && calcularPersonalizada()}
            placeholder="ej: x^3 * sin(x)"
            className="flex-1 px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
          />
          <button
            onClick={calcularPersonalizada}
            className="px-4 py-2 text-sm bg-purple-100 text-purple-700 border border-purple-300 rounded-lg hover:bg-purple-200 transition-colors"
          >
            Derivar
          </button>
        </div>
        {resultadoPersonalizado && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
            <span className="text-sm font-mono text-blue-700">f'(x) = {resultadoPersonalizado}</span>
          </div>
        )}
      </div>
    </div>
  )
}
