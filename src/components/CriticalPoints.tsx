import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { generarPuntos, derivar, encontrarCriticos } from '../utils/mathEngine'

const PRESETS = [
  { label: 'x³−6x', value: 'x^3 - 6*x' },
  { label: 'x⁴−8x²', value: 'x^4 - 8*x^2' },
  { label: 'sin(x)', value: 'sin(x)' },
  { label: 'x²−4', value: 'x^2 - 4' },
]

const TIPO_STYLES = {
  max: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', badge: 'bg-green-100 text-green-700', label: 'Máximo local' },
  min: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', badge: 'bg-blue-100 text-blue-700', label: 'Mínimo local' },
  inflexion: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', badge: 'bg-amber-100 text-amber-700', label: 'Posible inflexión' },
}

export default function CriticalPoints() {
  const [input, setInput] = useState('x^3 - 6*x')
  const [expr, setExpr] = useState('x^3 - 6*x')

  const d1 = derivar(expr)
  const criticos = encontrarCriticos(expr)
  const puntosFx = generarPuntos(expr, -7, 7)
  const puntosD1 = d1 ? generarPuntos(d1, -7, 7) : []

  const datos = puntosFx.map((p, i) => ({
    x: p.x,
    fx: p.y,
    dfx: puntosD1[i]?.y ?? null,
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
          Analizar
        </button>
      </div>

      {d1 && (
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1">f'(x) — igualamos a cero para encontrar críticos</p>
          <p className="text-sm font-mono text-purple-700">{d1} = 0</p>
        </div>
      )}

      {criticos.length > 0 ? (
        <div className="space-y-2">
          {criticos.map((c, i) => {
            const s = TIPO_STYLES[c.tipo]
            return (
              <div key={i} className={`flex items-center justify-between ${s.bg} ${s.border} border rounded-lg px-4 py-3`}>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${s.badge}`}>
                    {s.label}
                  </span>
                </div>
                <span className={`text-sm font-mono ${s.text}`}>
                  x = {c.x},  f(x) = {c.y}
                </span>
              </div>
            )
          })}
        </div>
      ) : (
        <p className="text-sm text-gray-400 italic">No se encontraron puntos críticos en [−10, 10].</p>
      )}

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={datos} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="x" type="number" domain={[-7, 7]} tickCount={8} tick={{ fontSize: 11 }} />
            <YAxis domain={[-15, 15]} tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(val: number, name: string) => [val?.toFixed(3), name === 'fx' ? 'f(x)' : "f'(x)"]}
              labelFormatter={l => `x = ${l}`}
            />
            <ReferenceLine x={0} stroke="#ccc" />
            <ReferenceLine y={0} stroke="#ccc" />
            {criticos.map((c, i) => (
              <ReferenceLine key={i} x={c.x} stroke="#D85A30" strokeDasharray="3 3" strokeWidth={1} />
            ))}
            <Line type="monotone" dataKey="fx" stroke="#534AB7" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="dfx" stroke="#185FA5" strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="w-5 h-0.5 bg-purple-600 inline-block"></span> f(x)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-5 border-t border-dashed border-blue-600 inline-block"></span> f'(x)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-5 border-t border-dashed border-orange-500 inline-block"></span> puntos críticos
        </span>
      </div>
    </div>
  )
}
