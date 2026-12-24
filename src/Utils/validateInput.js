export function isInputValid(name) {
  const isNameFilled = name === '' ? false : true
  return isNameFilled
}
export function isPhoneValid(phone){
  const pattern = /^(0\d{10}|\+234\d{10})$/
  return pattern.test(phone)
}
export function isZoneValid(zone){
  const isZonePicked = zone === 'none' || zone === '' ? false : true
  return isZonePicked
}
export function isAdressValid(address){
  const isAddress = address === '' ? false : true
  return isAddress
}