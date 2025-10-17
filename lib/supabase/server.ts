import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database.types'

// Server-side Supabase client
// Note: For production, consider using @supabase/ssr for better cookie handling
export function createServerClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  )
}
