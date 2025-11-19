import { useState } from 'react'
import { calculatePnL, CalculationInput, CalculationResult } from '../utils/calc'

function NumberInput({label, value, onChange, step='any'}: any){
  return (
    <label className="block mb-3">
      <div className="text-sm font-medium mb-1">{label}</div>
      <input
        className="w-full border rounded px-3 py-2"
        value={value}
        onChange={e => onChange(e.target.value)}
        inputMode="decimal"
        step={step}
      />
    </label>
  )
}

export default function Calculator(){
  const [form, setForm] = useState<Partial<CalculationInput>>({
    capital: '100',
    entry: '100',
    exit: '110',
    leverage: '10',
    position: 'long',
    feesPercent: '0.1'
  })
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  function updateField(key: string, val: string){
    setForm(prev => ({...prev, [key]: val}))
  }

  function onCalculate(){
    setError(null)
    try {
      const parsed: CalculationInput = {
        capital: Number(form.capital),
        entry: Number(form.entry),
        exit: Number(form.exit),
        leverage: Number(form.leverage),
        position: form.position as 'long' | 'short',
        feesPercent: Number(form.feesPercent || 0)
      }
      const res = calculatePnL(parsed)
      setResult(res)
    } catch (e: any){
      setError(e.message || 'Invalid input')
      setResult(null)
    }
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <NumberInput label="Capital (USD)" value={form.capital} onChange={(v:any)=>updateField('capital', v)} />
        <NumberInput label="Leverage (x)" value={form.leverage} onChange={(v:any)=>updateField('leverage', v)} />
        <NumberInput label="Entry Price" value={form.entry} onChange={(v:any)=>updateField('entry', v)} />
        <NumberInput label="Exit Price" value={form.exit} onChange={(v:any)=>updateField('exit', v)} />
        <NumberInput label="Fees (%) per side (optional)" value={form.feesPercent} onChange={(v:any)=>updateField('feesPercent', v)} />
        <label className="block mb-3">
          <div className="text-sm font-medium mb-1">Position</div>
          <select className="w-full border rounded px-3 py-2" value={form.position} onChange={e=>updateField('position', e.target.value)}>
            <option value="long">Long</option>
            <option value="short">Short</option>
          </select>
        </label>
      </div>

      <div className="flex gap-3 mt-4">
        <button onClick={onCalculate} className="px-4 py-2 bg-blue-600 text-white rounded">Calculate</button>
        <button onClick={()=>{ setForm({capital:'100',entry:'100',exit:'110',leverage:'10',position:'long',feesPercent:'0.1'}); setResult(null); setError(null)}} className="px-4 py-2 border rounded">Reset</button>
      </div>

      {error && <div className="mt-4 text-red-600">{error}</div>}

      {result && (
        <div className="mt-6 bg-gray-50 border rounded p-4">
          <h3 className="font-semibold mb-2">Result</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            <div>Position: {result.position}</div>
            <div>Notional Exposure: {result.notional.toFixed(8)}</div>
            <div>Spot Profit: {result.spotProfit.toFixed(8)} ({result.spotProfitPercent.toFixed(4)}%)</div>
            <div>Leveraged P&L: {result.leveragedPnL.toFixed(8)} ({result.leveragedPercent.toFixed(4)}%)</div>
            <div>Estimated Liquidation Price: {result.liquidationPrice === null ? '—' : result.liquidationPrice.toFixed(8)}</div>
            <div>Approx adverse move to wipe capital: {result.adverseMovePercent === null ? '—' : result.adverseMovePercent.toFixed(4) + '%'}</div>
            <div>Fees paid (total): {result.feesTotal.toFixed(8)}</div>
            <div>Final Capital after trade: {result.finalCapital.toFixed(8)}</div>
          </div>

          <div className="mt-3 text-xs text-gray-600">
            Notes: Fees are treated as percent per side and calculated on notional. Liquidation price is estimated with simple isolated margin model: liquidation occurs when remaining margin ≤ 0. This is an approximation — exchanges differ.
          </div>
        </div>
      )}
    </div>
  )
}
