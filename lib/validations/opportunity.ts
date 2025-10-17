import { z } from 'zod'

export const opportunitySchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres').max(255),
  type: z.enum(['internship', 'part-time', 'entry-level']),
  location: z.string().min(2, 'La ubicación es requerida'),
  locationType: z.enum(['remote', 'onsite', 'hybrid']),
  description: z.string().min(50, 'La descripción debe tener al menos 50 caracteres'),
  requirements: z.array(z.string()).min(1, 'Debes agregar al menos un requisito'),
  responsibilities: z.array(z.string()).optional(),
  benefits: z.array(z.string()).optional(),
  salaryRange: z.string().optional(),
  duration: z.string().optional(),
  startDate: z.string().optional(),
  deadline: z.string().optional(),
})

export const applicationSchema = z.object({
  coverLetter: z.string().max(1000, 'La carta de presentación no puede superar los 1000 caracteres').optional(),
})

export type OpportunityFormData = z.infer<typeof opportunitySchema>
export type ApplicationFormData = z.infer<typeof applicationSchema>
