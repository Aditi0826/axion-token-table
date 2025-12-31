export function formatNumber(value: number) {
  return value.toLocaleString("en-US")
}

export function formatCurrency(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  })
}
