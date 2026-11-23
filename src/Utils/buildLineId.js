export function buildLineId(itemId, {spice = '', extras = [], note = ''} ={}){
  const $extras = extras.map(item => item.id)
  .sort()
  .join('+')
  
  const spiceLevel = spice || ''
  const selectedExtras = $extras
  const kitchenNote = note.trim().toLowerCase() || ''
  return `${itemId}|${spiceLevel}|${selectedExtras}|${kitchenNote}`
}