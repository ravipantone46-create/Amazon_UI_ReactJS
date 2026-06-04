export const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatPrice(value) {
  return currency.format(value)
}

export function getDiscountedSavings(product) {
  return Math.max(product.mrp - product.price, 0)
}
