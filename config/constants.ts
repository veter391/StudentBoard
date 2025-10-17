export const APP_NAME = 'StudentBoard'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const OPPORTUNITY_TYPES = {
  internship: 'Prácticas',
  'part-time': 'Tiempo Parcial',
  'entry-level': 'Nivel de Entrada',
} as const

export const LOCATION_TYPES = {
  remote: 'Remoto',
  onsite: 'Presencial',
  hybrid: 'Híbrido',
} as const

export const APPLICATION_STATUS = {
  submitted: 'Enviada',
  reviewing: 'En Revisión',
  accepted: 'Aceptada',
  rejected: 'Rechazada',
} as const

export const COMPANY_SIZES = [
  '1-10',
  '10-50',
  '50-100',
  '100-500',
  '500+',
] as const

export const INDUSTRIES = [
  'Tecnología',
  'Consultoría',
  'Finanzas',
  'Marketing',
  'Educación',
  'Salud',
  'Retail',
  'Startups',
  'Otros',
] as const

export const SPANISH_CITIES = [
  'Madrid',
  'Barcelona',
  'Valencia',
  'Sevilla',
  'Bilbao',
  'Málaga',
  'Zaragoza',
  'Remoto',
] as const
