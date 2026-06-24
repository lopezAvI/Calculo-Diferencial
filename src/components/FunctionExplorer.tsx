import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { generarPuntos, derivar } from '../utils/mathEngine'

const PRESETS = [
  { label: 'x²−3x+2', value: 'x^2 - 3*x + 2' },
  { label: 'sin(x)', value: 'sin(x)' },
  { label: 'x³−6x', value: 'x^3 - 6*x' },
  { label: 'eˣ', value: 'e^x' },
  { label: 'ln(x)', value: 'log(x)' },
  { label: 'x²·cos(x)', value: 'x^2 * cos(x)' },
]

export default function FunctionExplorer() {
  const [input, setInput] = useState('x^2 - 3*x + 2')
  const [expr, setExpr] = useState('x^2 - 3*x + 2')
  const [error, setError] = useState('')

  const d1 = derivar(expr)
  const d2 = d1 ? derivar(d1) : ''

  const puntosFx = generarPuntos(expr, -6, 6)
  const puntosD1 = d1 ? generarPuntos(d1, -6, 6) : []

  const datos = puntosFx.map((p, i) => ({
    x: p.x,
    fx: p.y,
    dfx: puntosD1[i]?.y ?? null,
  }))

  const graficar = () => {
    const d = derivar(input)
    if (!d && input.trim()) {
      setError('Función inválida. Ejemplo: x^2 + sin(x)')
      return
    }
    setError('')
    setExpr(input)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map(p => (
          <button
            key={p.value}
            onClick={() => { setInput(p.value); setExpr(p.value); setError('') }}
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
          onKeyDown={e => e.key === 'Enter' && graficar()}
          placeholder="ej: x^2 + sin(x)"
          className="flex-1 px-3 py-2 text-sm font-mono border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <button
          onClick={graficar}
          className="px-4 py-2 text-sm bg-purple-100 text-purple-700 border border-purple-300 rounded-lg hover:bg-purple-200 transition-colors"
        >
          Graficar
        </button>
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1">f(x)</p>
          <p className="text-sm font-mono text-gray-800 truncate">{expr}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
          <p className="text-xs text-gray-500 mb-1">f'(x)</p>
          <p className="text-sm font-mono text-blue-700 truncate">{d1 || '—'}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
          <p className="text-xs text-gray-500 mb-1">f''(x)</p>
          <p className="text-sm font-mono text-blue-700 truncate">{d2 || '—'}</p>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={datos} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="x" type="number" domain={[-6, 6]} tickCount={7} tick={{ fontSize: 11 }} />
            <YAxis domain={[-10, 10]} tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(val: number, name: string) => [val?.toFixed(3), name === 'fx' ? 'f(x)' : "f'(x)"]}
              labelFormatter={l => `x = ${l}`}
            />
            <ReferenceLine x={0} stroke="#ccc" />
            <ReferenceLine y={0} stroke="#ccc" />
            <Line type="monotone" dataKey="fx" stroke="#534AB7" strokeWidth={2} dot={false} name="fx" />
            <Line type="monotone" dataKey="dfx" stroke="#185FA5" strokeWidth={1.5} strokeDasharray="5 3" dot={false} name="dfx" />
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
      </div>
    </div>
  )
}
