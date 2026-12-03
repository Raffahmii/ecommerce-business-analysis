export function fmtUSD(n, decimals = 0) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD',
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  }).format(n)
}

export function fmtPct(n, decimals = 2) {
  return `${n.toFixed(decimals)}%`
}