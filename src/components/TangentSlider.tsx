import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { evaluar, derivar, generarPuntos } from '../utils/mathEngine'

const PRESETS = [
  { label: 'x²', value: 'x^2' },
  { label: 'sin(x)', value: 'sin(x)' },
  { label: 'x³', value: 'x^3' },
  { label: 'cos(x)', value: 'cos(x)' },
]

export default function TangentSlider() {
  const [input, setInput] = useState('x^2')
  const [expr, setExpr] = useState('x^2')
  const [x0, setX0] = useState(1)

  const d1 = derivar(expr)
  const y0 = evaluar(expr, x0)
  const pendiente = d1 ? evaluar(d1, x0) : NaN
  const intercepto = y0 - pendiente * x0

  const puntosFx = generarPuntos(expr, -6, 6)
  const tangentePuntos = isFinite(pendiente)
    ? generarPuntos(`${pendiente.toFixed(6)} * x + ${intercepto.toFixed(6)}`, -6, 6, 2)
    : []

  const datos = puntosFx.map((p, i) => ({
    x: p.x,
    fx: p.y,
    tangente: tangentePuntos[i]?.y ?? null,
  }))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map(p => (
          <button
            key={p.value}
            onClick={() => { setInput(p.value); setExpr(p.value) }}
            className="px-3 py-1 text-xs font-mono bg-gray-100 hover:bg-purple-100 hover:text-purple-700 border border-gray-200 rounded-full transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <span className="text-sm text-gray-500 font-mono self-center">f(x) =</span>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') setExpr(input) }}
          className="flex-1 px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <button
          onClick={() => setExpr(input)}
          className="px-4 py-2 text-sm bg-purple-100 text-purple-700 border border-purple-300 rounded-lg hover:bg-purple-200 transition-colors"
        >
          Aplicar
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 min-w-16">x₀ = {x0.toFixed(1)}</span>
          <input
            type="range"
            min={-5}
            max={5}
            step={0.1}
            value={x0}
            onChange={e => setX0(parseFloat(e.target.value))}
            className="flex-1 accent-purple-600"
          />
        </div>
      </div>

      {isFinite(pendiente) && isFinite(y0) && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 font-mono text-sm text-blue-800 space-y-1">
          <p>f({x0.toFixed(2)}) = {y0.toFixed(4)}</p>
          <p>f'({x0.toFixed(2)}) = {pendiente.toFixed(4)} <span className="text-blue-500">(pendiente)</span></p>
          <p>Tangente: y = {pendiente.toFixed(3)}·(x − {x0.toFixed(2)}) + {y0.toFixed(3)}</p>
        </div>
      )}

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={datos} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="x" type="number" domain={[-6, 6]} tickCount={7} tick={{ fontSize: 11 }} />
            <YAxis domain={[-12, 12]} tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(val: number, name: string) => [
                val?.toFixed(3),
                name === 'fx' ? 'f(x)' : 'tangente'
              ]}
              labelFormatter={l => `x = ${l}`}
            />
            <ReferenceLine x={0} stroke="#ccc" />
            <ReferenceLine y={0} stroke="#ccc" />
            <ReferenceLine x={x0} stroke="#D85A30" strokeDasharray="3 3" strokeWidth={1} />
            <Line type="monotone" dataKey="fx" stroke="#534AB7" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="tangente" stroke="#D85A30" strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="w-5 h-0.5 bg-purple-600 inline-block"></span> f(x)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-5 border-t border-dashed border-orange-500 inline-block"></span> tangente en x₀
        </span>
      </div>
    </div>
  )
}
