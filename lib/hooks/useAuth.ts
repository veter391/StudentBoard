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
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single() as { data: any; error: any }

      if (userError) throw userError

      let profileData: any = null

      const userRole = userData?.role as "student" | "company" | undefined

      if (userRole === 'student') {
        const { data } = await supabase
          .from('student_profiles')
          .select('*')
          .eq('user_id', userId)
          .single()
        profileData = { student_profile: data }
      } else if (userRole === 'company') {
        const { data } = await supabase
          .from('company_profiles')
          .select('*')
          .eq('user_id', userId)
          .single()
        profileData = { company_profile: data }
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
