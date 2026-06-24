import * as math from 'mathjs'

export const evaluar = (expr: string, x: number): number => {
  try {
    const resultado = math.evaluate(expr, { x })
    return typeof resultado === 'number' ? resultado : NaN
  } catch {
    return NaN
  }
}

export const derivar = (expr: string): string => {
  try {
    return math.derivative(expr, 'x').toString()
  } catch {
    return ''
  }
}

export const generarPuntos = (
  expr: string,
  min = -10,
  max = 10,
  pasos = 300
): { x: number; y: number }[] => {
  return Array.from({ length: pasos }, (_, i) => {
    const x = min + (i / pasos) * (max - min)
    const y = evaluar(expr, x)
    return { x: +x.toFixed(3), y: +y.toFixed(4) }
  }).filter(p => isFinite(p.y) && Math.abs(p.y) < 1000)
}

export const encontrarCriticos = (
  expr: string
): { x: number; y: number; tipo: 'max' | 'min' | 'inflexion' }[] => {
  const d1 = derivar(expr)
  const d2 = derivar(d1)
  if (!d1) return []

  const candidatos: { x: number; y: number; tipo: 'max' | 'min' | 'inflexion' }[] = []

  for (let i = -100; i <= 100; i++) {
    const x = i * 0.1
    const prev = evaluar(d1, x - 0.05)
    const next = evaluar(d1, x + 0.05)

    if (isFinite(prev) && isFinite(next) && prev * next < 0) {
      const xMid = +x.toFixed(2)
      const y = +evaluar(expr, xMid).toFixed(3)
      const d2val = evaluar(d2, xMid)
      const tipo = d2val > 0.01 ? 'min' : d2val < -0.01 ? 'max' : 'inflexion'

      if (!candidatos.find(c => Math.abs(c.x - xMid) < 0.3)) {
        candidatos.push({ x: xMid, y, tipo })
      }
    }
  }

  return candidatos
}
