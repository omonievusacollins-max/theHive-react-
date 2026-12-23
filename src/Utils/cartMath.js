export function extrasTotal(line) {
  // sum of line.extras prices
  const extra = line.extras ?? ''
  const extrasPrice = extra.map(item => Number(item.price)).reduce((acc, num) => acc + num, 0)
  return extrasPrice
}

export function unitPrice(line) {
  return line.price + extrasTotal(line)
  // line.price + extrasTotal(line)
}
export function cartExtraTotal(cart) {
  return (cart ?? []).reduce(
    (sum, line) => sum + (extrasTotal(line) * line.qty) ,0)
}

export function lineTotal(line) {
  return unitPrice(line) * line.qty
}

export function cartSubtotal(cart) {
  return (cart ?? []).reduce((sum, l)=> sum + (l.price * l.qty), 0)
  // add up lineTotal for each line
}
export function deliveryCalc(zones, selectedZone){
  const pickedZone = zones.find(zone => zone.id === selectedZone) ?? {}
  return pickedZone.fee ?? 0
}
export function cartTotal(cart, deliveryFee){
  return cartSubtotal(cart) + cartExtraTotal(cart) + deliveryFee
}