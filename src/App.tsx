import { useState } from 'react'
import FunctionExplorer from './components/FunctionExplorer'
import TangentSlider from './components/TangentSlider'
import DerivativeRules from './components/DerivativeRules'
import CriticalPoints from './components/CriticalPoints'

const TABS = [
  { id: 'explorador', label: 'Explorador f(x)' },
  { id: 'tangente', label: 'Recta tangente' },
  { id: 'reglas', label: 'Reglas' },
  { id: 'criticos', label: 'Puntos críticos' },
]

export default function App() {
  const [tab, setTab] = useState('explorador')

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-medium text-gray-900">Cálculo Diferencial</h1>
          <p className="text-sm text-gray-500 mt-1">Explorador interactivo de derivadas y sus aplicaciones</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-5 py-3 text-sm whitespace-nowrap transition-colors border-b-2 ${
                  tab === t.id
                    ? 'border-purple-600 text-purple-700 font-medium bg-purple-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="p-5">
            {tab === 'explorador' && <FunctionExplorer />}
            {tab === 'tangente' && <TangentSlider />}
            {tab === 'reglas' && <DerivativeRules />}
            {tab === 'criticos' && <CriticalPoints />}
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-6">
          INACAP Concepción-Talcahuano · Cálculo Diferencial
        </p>
      </div>
    </div>
  )
}
