# StudentBoard MVP - Guía de Desarrollo

## 📋 Estado del Proyecto

### ✅ Completado
- [x] Configuración base de Next.js 15 con TypeScript
- [x] Configuración de Tailwind CSS y sistema de diseño
- [x] Estructura de carpetas y organización
- [x] Tipos de TypeScript y database types
- [x] Cliente de Supabase (browser y server)
- [x] Hooks y utilidades base
- [x] Validaciones con Zod
- [x] Package.json con todas las dependencias

### 🚧 En Progreso (Implementar)
- [ ] Componentes UI base (shadcn/ui)
- [ ] Sistema de autenticación completo
- [ ] Páginas principales de la aplicación
- [ ] Sistema de rutas y navegación

### 📝 Por Hacer
- [ ] Dashboard de estudiante
- [ ] Dashboard de empresa
- [ ] Sistema de mensajería
- [ ] Sistema de notificaciones
- [ ] Tests (opcional para MVP)

---

## 🏗️ Fase 1: Componentes UI Base (1-2 días)

### Objetivo
Crear los componentes UI fundamentales usando shadcn/ui y Radix UI.

### Componentes a Crear

#### 1. Button (`components/ui/button.tsx`)
```bash
# Instalar desde shadcn/ui CLI (recomendado)
npx shadcn@latest add button
```

O crear manualmente basándose en Radix UI.

#### 2. Input (`components/ui/input.tsx`)
```bash
npx shadcn@latest add input
```

#### 3. Card (`components/ui/card.tsx`)
```bash
npx shadcn@latest add card
```

#### 4. Dialog (`components/ui/dialog.tsx`)
```bash
npx shadcn@latest add dialog
```

#### 5. Select (`components/ui/select.tsx`)
```bash
npx shadcn@latest add select
```

#### 6. Toast (`components/ui/toast.tsx`)
```bash
npx shadcn@latest add toast
```

#### 7. Avatar (`components/ui/avatar.tsx`)
```bash
npx shadcn@latest add avatar
```

#### 8. Tabs (`components/ui/tabs.tsx`)
```bash
npx shadcn@latest add tabs
```

### Componentes Personalizados

#### LoadingSpinner (`components/shared/LoadingSpinner.tsx`)
```typescript
export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
    </div>
  )
}
```

---

## 🔐 Fase 2: Sistema de Autenticación (2-3 días)

### Archivos a Crear

#### 1. Formulario de Login (`components/auth/LoginForm.tsx`)
```typescript
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, LoginFormData } from '@/lib/validations/auth'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function LoginForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true)
    setError('')

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    router.push('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Implementar campos del formulario */}
    </form>
  )
}
```

#### 2. Formulario de Registro (`components/auth/RegisterForm.tsx`)
Similar estructura con validación de registro.

#### 3. Ruta Protegida (`components/auth/ProtectedRoute.tsx`)
```typescript
'use client'

import { useAuth } from '@/lib/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    }
  }, [user, loading, router])

  if (loading) {
    return <LoadingSpinner />
  }

  if (!user) {
    return null
  }

  return <>{children}</>
}
```

### Páginas de Autenticación

#### Login Page (`app/auth/login/page.tsx`)
```typescript
import { LoginForm } from '@/components/auth/LoginForm'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-center">Iniciar Sesión</h2>
        <LoginForm />
      </div>
    </div>
  )
}
```

#### Register Page (`app/auth/registro/page.tsx`)
Similar estructura con RegisterForm.

---

## 🏠 Fase 3: Layout y Navegación (1-2 días)

### Root Layout (`app/layout.tsx`)
```typescript
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudentBoard - Conectando estudiantes con oportunidades",
  description: "Plataforma para encontrar prácticas, empleos y oportunidades para estudiantes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

### Providers (`app/providers.tsx`)
```typescript
'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { Toaster } from '@/components/ui/toast'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster />
    </QueryClientProvider>
  )
}
```

### Navbar (`components/shared/Navbar.tsx`)
```typescript
'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'

export function Navbar() {
  const { user, isAuthenticated, signOut } = useAuth()

  return (
    <nav className="border-b bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            StudentBoard
          </Link>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">Dashboard</Link>
                <Link href="/oportunidades">Oportunidades</Link>
                <Link href="/perfil">Perfil</Link>
                <Button onClick={signOut} variant="outline">
                  Cerrar Sesión
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="outline">Iniciar Sesión</Button>
                </Link>
                <Link href="/auth/registro">
                  <Button>Registrarse</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
```

### Home Page (`app/page.tsx`)
```typescript
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="mb-6 text-5xl font-bold">
            Conecta con tu Futuro Profesional
          </h1>
          <p className="mb-8 text-xl">
            Encuentra prácticas, empleos y oportunidades pensadas para estudiantes
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/auth/registro">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                Comenzar Gratis
              </Button>
            </Link>
            <Link href="/oportunidades">
              <Button size="lg" variant="outline" className="border-white text-white">
                Ver Oportunidades
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">
            ¿Por qué StudentBoard?
          </h2>
          {/* Agregar features cards */}
        </div>
      </section>
    </div>
  )
}
```

---

## 💼 Fase 4: Oportunidades (3-4 días)

### Componentes a Crear

#### 1. OpportunityCard (`components/oportunidades/OpportunityCard.tsx`)
Tarjeta visual para mostrar oportunidad en el listado.

#### 2. OpportunityList (`components/oportunidades/OpportunityList.tsx`)
Grid de oportunidades con paginación.

#### 3. OpportunityFilters (`components/oportunidades/OpportunityFilters.tsx`)
Filtros por tipo, ubicación, modalidad.

#### 4. ApplyModal (`components/oportunidades/ApplyModal.tsx`)
Modal para aplicar a una oportunidad.

### Páginas a Crear

#### Listado (`app/oportunidades/page.tsx`)
```typescript
'use client'

import { OpportunityList } from '@/components/oportunidades/OpportunityList'
import { OpportunityFilters } from '@/components/oportunidades/OpportunityFilters'
import { useState } from 'react'

export default function OpportunidadesPage() {
  const [filters, setFilters] = useState({})

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Oportunidades</h1>
      <div className="grid gap-6 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <OpportunityFilters onChange={setFilters} />
        </aside>
        <main className="lg:col-span-3">
          <OpportunityList filters={filters} />
        </main>
      </div>
    </div>
  )
}
```

#### Detalle (`app/oportunidades/[id]/page.tsx`)
Vista detallada de una oportunidad con botón de aplicar.

---

## 📊 Fase 5: Dashboard (2-3 días)

### Dashboard de Estudiante
- Recomendaciones personalizadas
- Aplicaciones recientes
- Oportunidades guardadas
- Estadísticas

### Dashboard de Empresa
- Oportunidades publicadas
- Aplicaciones recibidas
- Estadísticas de visualizaciones
- Mensajes pendientes

### Página (`app/dashboard/page.tsx`)
```typescript
'use client'

import { useAuth } from '@/lib/hooks/useAuth'
import { StudentDashboard } from '@/components/dashboard/StudentDashboard'
import { CompanyDashboard } from '@/components/dashboard/CompanyDashboard'

export default function DashboardPage() {
  const { user, isStudent, isCompany } = useAuth()

  if (isStudent) {
    return <StudentDashboard user={user!} />
  }

  if (isCompany) {
    return <CompanyDashboard user={user!} />
  }

  return null
}
```

---

## 👤 Fase 6: Perfiles (2-3 días)

### Perfil de Estudiante
- Información personal
- Educación
- Skills
- CV
- Proyectos (opcional)

### Perfil de Empresa
- Información de la empresa
- Descripción
- Logo
- Ubicación

### Edición de Perfil
Formularios con validación para actualizar información.

---

## 💬 Fase 7: Mensajería (2-3 días)

### Componentes
- Lista de conversaciones
- Chat interface
- Nuevo mensaje
- Notificaciones en tiempo real (opcional)

### Implementación Básica
- Usar Supabase Realtime para actualizaciones
- Sistema de notificaciones por email

---

## 🎨 Fase 8: Estilos y UX (1-2 días)

### Globales CSS (`app/globals.css`)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --primary: 199 100% 50%;
    --primary-foreground: 0 0% 100%;
  }
}
```

### Mejoras UX
- Loading states
- Error boundaries
- Optimistic updates
- Skeleton loaders
- Toast notifications

---

## 🧪 Fase 9: Testing (Opcional para MVP)

### Unit Tests
```bash
npm install -D vitest @testing-library/react
```

### E2E Tests
```bash
npm install -D @playwright/test
```

---

## 🚀 Fase 10: Deployment

### Pre-Deploy Checklist
- [ ] Todas las variables de entorno configuradas
- [ ] Database migrations ejecutadas
- [ ] Build exitoso (`npm run build`)
- [ ] No hay errores de TypeScript
- [ ] Tested en mobile y desktop

### Deploy a Vercel
1. Push a GitHub
2. Conectar repo en Vercel
3. Configurar env variables
4. Deploy

---

## 📝 Orden Sugerido de Implementación

### Semana 1
1. Día 1-2: Componentes UI base
2. Día 3-4: Sistema de autenticación
3. Día 5-7: Layout y home page

### Semana 2
1. Día 8-10: Sistema de oportunidades (listado y detalle)
2. Día 11-12: Sistema de aplicaciones
3. Día 13-14: Dashboard básico

### Semana 3
1. Día 15-16: Perfiles de usuario
2. Día 17-18: Mensajería básica
3. Día 19-20: Pulido y bug fixes

### Semana 4
1. Día 21-22: Testing y optimización
2. Día 23-24: Deploy y documentación
3. Día 25-28: Buffer para imprevistos

---

## 🐛 Debugging Tips

### Error Común: Supabase RLS
Si recibes errores de permisos:
```sql
-- Verificar políticas RLS en Supabase
SELECT * FROM pg_policies;
```

### Error Común: Hydration Mismatch
Usar `'use client'` en componentes que:
- Usan hooks (useState, useEffect)
- Acceden a window/document
- Usan event listeners

### Error Común: Module Not Found
```bash
# Limpiar caché
rm -rf .next
npm run dev
```

---

## 📚 Recursos de Aprendizaje

### Next.js App Router
- [Docs oficiales](https://nextjs.org/docs/app)
- [Learn Next.js](https://nextjs.org/learn)

### Supabase
- [Docs de Auth](https://supabase.com/docs/guides/auth)
- [Docs de Database](https://supabase.com/docs/guides/database)
- [RLS Policies](https://supabase.com/docs/guides/auth/row-level-security)

### shadcn/ui
- [Components](https://ui.shadcn.com/docs/components)
- [CLI Usage](https://ui.shadcn.com/docs/cli)

---

## ✅ Definition of Done

Cada feature está completa cuando:
- [ ] Código implementado y funcional
- [ ] Sin errores de TypeScript
- [ ] Responsive (mobile y desktop)
- [ ] Accesible (keyboard navigation)
- [ ] Loading y error states
- [ ] Comentado (si es complejo)

---

**¡Éxito en tu desarrollo! Recuerda: MVP = Minimum Viable Product. No todo tiene que ser perfecto, solo funcional.**
