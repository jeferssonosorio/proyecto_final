export function toApiDate(isoDate) {
  if (!isoDate) {
    return ''
  }
  const [year, month, day] = isoDate.split('-')
  return `${day}/${month}/${year}`
}

export function fromApiDate(apiDate) {
  if (!apiDate || typeof apiDate !== 'string') {
    return ''
  }
  const parts = apiDate.split('/')
  if (parts.length !== 3) {
    return ''
  }
  const [day, month, year] = parts
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}
