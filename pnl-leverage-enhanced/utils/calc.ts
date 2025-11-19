export type CalculationInput = {
  capital: number
  entry: number
  exit: number
  leverage: number
  position: 'long' | 'short'
  feesPercent: number // percent per side, e.g., 0.1 = 0.1%
}

export type CalculationResult = {
  position: 'long' | 'short'
  notional: number
  spotProfit: number
  spotProfitPercent: number
  leveragedPnL: number
  leveragedPercent: number
  liquidationPrice: number | null
  adverseMovePercent: number | null
  feesTotal: number
  finalCapital: number
}

function validate(inp: CalculationInput){
  if (!isFinite(inp.capital) || inp.capital <= 0) throw new Error('Capital must be > 0')
  if (!isFinite(inp.entry) || inp.entry <= 0) throw new Error('Entry price must be > 0')
  if (!isFinite(inp.exit) || inp.exit <= 0) throw new Error('Exit price must be > 0')
  if (!isFinite(inp.leverage) || inp.leverage <= 0) throw new Error('Leverage must be > 0')
  if (Math.abs(inp.feesPercent) > 100) throw new Error('Fees percent seems invalid')
}

export function calculatePnL(inp: CalculationInput): CalculationResult {
  validate(inp)
  const { capital, entry, exit, leverage, position, feesPercent } = inp

  // notional = capital * leverage
  const notional = capital * leverage

  // spot profit in $ (from underlying asset)
  const spotQty = capital / entry // how many units user controls without leverage (for intuitive basis)
  const spotProfit = (exit - entry) * spotQty * (position === 'long' ? 1 : -1)
  const spotProfitPercent = (spotProfit / capital) * 100

  // leveraged PnL approx = spotProfit * leverage
  const leveragedPnL = spotProfit * leverage
  const leveragedPercent = (leveragedPnL / capital) * 100

  // fees (simple): feesPercent is percent per side applied to notional
  const feesTotal = (feesPercent/100) * notional * 2 // entry + exit
  const finalCapital = capital + leveragedPnL - feesTotal

  // liquidation estimate (isolated margin, no maintenance margin considered)
  // For long: liquidation price = entry * (1 - 1/leverage)
  // For short: liquidation price = entry * (1 + 1/leverage)
  // This is a simplified heuristic — many exchanges use maintenance margin and funding.
  let liquidationPrice: number | null = null
  let adverseMovePercent: number | null = null
  if (leverage > 0){
    if (position === 'long'){
      liquidationPrice = entry * (1 - 1/leverage)
      adverseMovePercent = ((entry - liquidationPrice) / entry) * 100
      if (liquidationPrice <= 0) liquidationPrice = null
    } else {
      liquidationPrice = entry * (1 + 1/leverage)
      adverseMovePercent = ((liquidationPrice - entry) / entry) * 100
    }
  }

  return {
    position,
    notional,
    spotProfit,
    spotProfitPercent,
    leveragedPnL,
    leveragedPercent,
    liquidationPrice,
    adverseMovePercent,
    feesTotal,
    finalCapital
  }
}
