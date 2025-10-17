import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { CookieOptions } from '@supabase/ssr'

export async function middleware(req: NextRequest) {
  let response = NextResponse.next({
    request: req,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return req.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  // Refresh session if expired - this also updates cookies
  const {
    data: { session },
  } = await supabase.auth.getSession()

  const path = req.nextUrl.pathname

  // Skip middleware for static files and API routes
  if (
    path.startsWith('/_next/') ||
    path.startsWith('/api/') ||
    path.startsWith('/static/')
  ) {
    return response
  }

  // Auth pages
  const authPages = ['/auth/login', '/auth/registro', '/auth/recuperar-contrasena', '/auth/confirmar-email', '/auth/reset-password']

  // Public pages anyone can see
  const publicPages = ['/', '/opportunities', '/about-us', '/privacidad', '/terminos', '/test-auth']

  // Always allow logout page
  if (path === '/auth/logout') {
    return response
  }

  const isAuthPage = authPages.some(page => path.startsWith(page))
  const isPublicPage = publicPages.includes(path) || path.startsWith('/opportunities/')

  // If user is authenticated
  if (session) {
    const userRole = session.user.user_metadata?.role as 'student' | 'company' | undefined

    // If logged in user goes to auth pages, redirect to dashboard
    if (isAuthPage) {
      const destination = userRole === 'company' ? '/dashboard/company' : '/dashboard'
      return NextResponse.redirect(new URL(destination, req.url))
    }

    // If logged in user goes to homepage, redirect to dashboard
    if (path === '/') {
      const destination = userRole === 'company' ? '/dashboard/company' : '/dashboard'
      return NextResponse.redirect(new URL(destination, req.url))
    }

    // Company trying to access student dashboard
    if (path === '/dashboard' && userRole === 'company') {
      return NextResponse.redirect(new URL('/dashboard/company', req.url))
    }

    // Student trying to access company dashboard
    if (path.startsWith('/dashboard/company') && userRole !== 'company') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }

    // All other routes are allowed for authenticated users
    return response
  }

  // User is NOT authenticated
  // Allow auth pages and public pages
  if (isAuthPage || isPublicPage) {
    return response
  }

  // Redirect to login for any protected route
  const redirectUrl = new URL('/auth/login', req.url)
  redirectUrl.searchParams.set('redirect', path)
  return NextResponse.redirect(redirectUrl)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, icon, apple-icon, opengraph-image (metadata files)
     * - public files (images, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|icon|apple-icon|opengraph-image|images|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
