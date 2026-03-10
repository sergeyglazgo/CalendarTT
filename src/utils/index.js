export const toTimeString = (isoString) => {
  if (!isoString) return ''
  const d = new Date(isoString)
  return d.toTimeString().slice(0, 5)
}

export const toDateString = (isoString) => {
  if (!isoString) return ''
  return new Date(isoString).toISOString().split('T')[0]
}
