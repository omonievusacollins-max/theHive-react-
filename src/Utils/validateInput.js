export function isInputValid(name) {
  const isNameFilled = name === '' ? false : true
  console.log(isNameFilled, name)
  return isNameFilled
}
export function isPhoneValid(phone){
  const pattern = /^(0\d{10}|\+234\d{10})$/
  return pattern.test(phone)
}