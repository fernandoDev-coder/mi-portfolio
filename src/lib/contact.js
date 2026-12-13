export const initialForm = () => ({ name: '', email: '', company: '', subject: '', message: '', website: '' })
export const fieldLimits = { name: 80, email: 254, company: 100, subject: 120, message: 5000 }
export function validateForm(values) {
  const invalid = {}
  for (const [field, limit] of Object.entries(fieldLimits)) {
    const value = typeof values[field] === 'string' ? values[field].trim() : ''
    if ((!value && field !== 'company') || value.length > limit) invalid[field] = true
    if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) invalid[field] = true
    if (field === 'message' && value.length < 30) invalid[field] = true
  }
  return invalid
}
