'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { User, UserWithProfile } from '@/types'
import { useRouter } from 'next/navigation'

export function useAuth() {
  const [user, setUser] = useState<UserWithProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user.id)
      } else {
        setLoading(false)
      }
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await fetchUserProfile(session.user.id)
      } else {
        setUser(null)
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId: string) => {
    try {
      // Get user data from auth.users metadata
      const { data: { user: authUser } } = await supabase.auth.getUser()

      if (!authUser) {
        setLoading(false)
        return
      }

      // Extract metadata from auth user
      const userData = {
        id: authUser.id,
        email: authUser.email!,
        role: authUser.user_metadata?.role as "student" | "company",
        first_name: authUser.user_metadata?.first_name || '',
        last_name: authUser.user_metadata?.last_name || '',
      }

      let profileData: any = null

      // Fetch role-specific profile (may not exist yet)
      if (userData.role === 'student') {
        const { data, error } = await supabase
          .from('student_profiles')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle()

        // Only set profile if it exists, ignore 406 errors
        if (!error) {
          profileData = { student_profile: data }
        }
      } else if (userData.role === 'company') {
        const { data, error } = await supabase
          .from('company_profiles')
          .select('*')
          .eq('user_id', userId)
          .maybeSingle()

        // Only set profile if it exists, ignore 406 errors
        if (!error) {
          profileData = { company_profile: data }
        }
      }

      setUser({ ...userData, ...profileData } as UserWithProfile)
    } catch (error) {
      console.error('Error fetching user profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setUser(null)
    router.push('/auth/login')
  }

  return {
    user,
    loading,
    signOut,
    isAuthenticated: !!user,
    isStudent: user?.role === 'student',
    isCompany: user?.role === 'company',
  }
}
