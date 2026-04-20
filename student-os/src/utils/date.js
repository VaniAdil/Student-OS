export function formatDate(value) {
  if (!value) return 'No date'
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function dayLabel(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}
