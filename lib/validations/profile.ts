import { z } from 'zod'

export const studentProfileSchema = z.object({
  bio: z.string().max(500, 'La biografía no puede superar los 500 caracteres').optional(),
  university: z.string().max(255).optional(),
  degree: z.string().max(255).optional(),
  graduationYear: z.number().min(2020).max(2040).optional(),
  skills: z.array(z.string()).optional(),
  location: z.string().max(255).optional(),
  githubUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  linkedinUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  portfolioUrl: z.string().url('URL inválida').optional().or(z.literal('')),
})

export const companyProfileSchema = z.object({
  companyName: z.string().min(2, 'El nombre de la empresa es requerido'),
  industry: z.string().optional(),
  companySize: z.string().optional(),
  description: z.string().max(2000).optional(),
  website: z.string().url('URL inválida').optional().or(z.literal('')),
  location: z.string().max(255).optional(),
  foundedYear: z.number().min(1900).max(new Date().getFullYear()).optional(),
})

export type StudentProfileFormData = z.infer<typeof studentProfileSchema>
export type CompanyProfileFormData = z.infer<typeof companyProfileSchema>
