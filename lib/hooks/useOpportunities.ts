'use client'

import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase/client'
import { OpportunityWithCompany, OpportunityFilters } from '@/types'

export function useOpportunities(filters?: OpportunityFilters) {
  return useQuery({
    queryKey: ['opportunities', filters],
    queryFn: async () => {
      let query = supabase
        .from('opportunities_with_company')
        .select('*')
        .eq('status', 'active')
        .is('deleted_at', null)

      if (filters?.type) {
        query = query.eq('type', filters.type)
      }

      if (filters?.location) {
        query = query.ilike('location', `%${filters.location}%`)
      }

      if (filters?.locationType) {
        query = query.eq('location_type', filters.locationType)
      }

      if (filters?.search) {
        query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
      }

      // Sorting
      if (filters?.sort === 'oldest') {
        query = query.order('created_at', { ascending: true })
      } else if (filters?.sort === 'deadline') {
        query = query.order('deadline', { ascending: true, nullsFirst: false })
      } else {
        query = query.order('created_at', { ascending: false })
      }

      const { data, error } = await query

      if (error) throw error
      return data as OpportunityWithCompany[]
    },
  })
}

export function useOpportunity(id: string) {
  return useQuery({
    queryKey: ['opportunity', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('opportunities_with_company')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      return data as OpportunityWithCompany
    },
    enabled: !!id,
  })
}
