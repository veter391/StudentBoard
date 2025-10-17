import { Database } from './database.types'
import type {
  UserRole,
  OpportunityType,
  LocationType,
  OpportunityStatus,
  ApplicationStatus
} from './database.types'

// Re-export enums
export type { UserRole, OpportunityType, LocationType, OpportunityStatus, ApplicationStatus }

// User Types
export type User = Database['public']['Tables']['users']['Row']
export type StudentProfile = Database['public']['Tables']['student_profiles']['Row']
export type CompanyProfile = Database['public']['Tables']['company_profiles']['Row']

// Opportunity Types
export type Opportunity = Database['public']['Tables']['opportunities']['Row']
export type OpportunityWithCompany = Database['public']['Views']['opportunities_with_company']['Row']
export type Application = Database['public']['Tables']['applications']['Row']
export type SavedOpportunity = Database['public']['Tables']['saved_opportunities']['Row']

// Messaging Types
export type Conversation = Database['public']['Tables']['conversations']['Row']
export type Message = Database['public']['Tables']['messages']['Row']
export type Notification = Database['public']['Tables']['notifications']['Row']

// Extended Types
export interface UserWithProfile extends User {
  student_profile?: StudentProfile
  company_profile?: CompanyProfile
}

export interface ApplicationWithDetails extends Application {
  opportunity: OpportunityWithCompany
  student: StudentProfile & {
    first_name: string
    last_name: string
  }
}

export interface ConversationWithDetails extends Conversation {
  opportunity: Pick<Opportunity, 'id' | 'title'>
  other_user: {
    id: string
    name: string
    photo_url: string | null
  }
  last_message: Pick<Message, 'content' | 'created_at'> | null
  unread_count: number
}

// Form Types
export interface RegisterFormData {
  email: string
  password: string
  firstName: string
  lastName: string
  role: 'student' | 'company'
}

export interface LoginFormData {
  email: string
  password: string
}

export interface StudentProfileFormData {
  bio?: string
  university?: string
  degree?: string
  graduationYear?: number
  skills?: string[]
  location?: string
  githubUrl?: string
  linkedinUrl?: string
  portfolioUrl?: string
}

export interface CompanyProfileFormData {
  companyName: string
  industry?: string
  companySize?: string
  description?: string
  website?: string
  location?: string
  foundedYear?: number
}

export interface OpportunityFormData {
  title: string
  type: OpportunityType
  location: string
  locationType: LocationType
  description: string
  requirements: string[]
  responsibilities?: string[]
  benefits?: string[]
  salaryRange?: string
  duration?: string
  startDate?: string
  deadline?: string
}

export interface ApplicationFormData {
  coverLetter?: string
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: any
  }
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Filter Types
export interface OpportunityFilters {
  type?: OpportunityType
  location?: string
  locationType?: LocationType
  search?: string
  sort?: 'newest' | 'oldest' | 'deadline'
}

export interface ApplicationFilters {
  status?: ApplicationStatus
}
