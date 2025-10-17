export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = 'student' | 'company' | 'admin'
export type OpportunityType = 'internship' | 'part-time' | 'entry-level'
export type LocationType = 'remote' | 'onsite' | 'hybrid'
export type OpportunityStatus = 'draft' | 'active' | 'closed' | 'expired'
export type ApplicationStatus = 'submitted' | 'reviewing' | 'accepted' | 'rejected'

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          password_hash: string
          role: UserRole
          first_name: string
          last_name: string
          email_verified: boolean
          email_verification_token: string | null
          password_reset_token: string | null
          password_reset_expires: string | null
          last_login_at: string | null
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['users']['Insert']>
      }
      student_profiles: {
        Row: {
          id: string
          user_id: string
          bio: string | null
          university: string | null
          degree: string | null
          graduation_year: number | null
          skills: string[]
          profile_photo_url: string | null
          cv_url: string | null
          location: string | null
          github_url: string | null
          linkedin_url: string | null
          portfolio_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['student_profiles']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['student_profiles']['Insert']>
      }
      company_profiles: {
        Row: {
          id: string
          user_id: string
          company_name: string
          industry: string | null
          company_size: string | null
          description: string | null
          website: string | null
          logo_url: string | null
          location: string | null
          founded_year: number | null
          verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['company_profiles']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['company_profiles']['Insert']>
      }
      opportunities: {
        Row: {
          id: string
          company_id: string
          title: string
          type: OpportunityType
          location: string
          location_type: LocationType
          description: string
          requirements: string[]
          responsibilities: string[]
          benefits: string[]
          salary_range: string | null
          duration: string | null
          start_date: string | null
          deadline: string | null
          status: OpportunityStatus
          view_count: number
          application_count: number
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['opportunities']['Row'], 'id' | 'view_count' | 'application_count' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['opportunities']['Insert']>
      }
      applications: {
        Row: {
          id: string
          opportunity_id: string
          student_id: string
          cover_letter: string | null
          status: ApplicationStatus
          company_note: string | null
          applied_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['applications']['Row'], 'id' | 'applied_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['applications']['Insert']>
      }
      saved_opportunities: {
        Row: {
          id: string
          student_id: string
          opportunity_id: string
          saved_at: string
        }
        Insert: Omit<Database['public']['Tables']['saved_opportunities']['Row'], 'id' | 'saved_at'>
        Update: Partial<Database['public']['Tables']['saved_opportunities']['Insert']>
      }
      conversations: {
        Row: {
          id: string
          student_id: string
          company_id: string
          opportunity_id: string
          last_message_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['conversations']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['conversations']['Insert']>
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          sender_id: string
          content: string
          read_at: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['messages']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['messages']['Insert']>
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          title: string
          message: string
          data: Json | null
          read_at: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['notifications']['Insert']>
      }
    }
    Views: {
      opportunities_with_company: {
        Row: {
          id: string
          company_id: string
          title: string
          type: OpportunityType
          location: string
          location_type: LocationType
          description: string
          requirements: string[]
          salary_range: string | null
          deadline: string | null
          status: OpportunityStatus
          view_count: number
          application_count: number
          created_at: string
          company_name: string
          logo_url: string | null
          industry: string | null
          company_verified: boolean
        }
      }
    }
  }
}
