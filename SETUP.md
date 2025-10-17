# StudentBoard MVP - Guía de Configuración e Instalación

## 🚀 Inicio Rápido

### Paso 1: Instalar Dependencias

```bash
cd studentboard-app
npm install
```

### Paso 2: Configurar Supabase

1. Ve a [supabase.com](https://supabase.com) y crea un nuevo proyecto
2. Ve a Settings > API para obtener tus credenciales
3. Ve a SQL Editor y ejecuta todo el contenido de `../database/schema.sql`
4. Copia `.env.local.example` a `.env.local`:

```bash
cp .env.local.example .env.local
```

5. Edita `.env.local` con tus credenciales:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Paso 3: Ejecutar el Proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## 📁 Estructura del Proyecto

```
studentboard-app/
├── app/                          # Next.js App Router
│   ├── (auth)/                  # Rutas de autenticación
│   │   ├── login/              # Página de login
│   │   └── registro/           # Página de registro
│   ├── (dashboard)/            # Rutas con layout de dashboard
│   │   ├── dashboard/          # Dashboard principal
│   │   ├── perfil/            # Perfil de usuario
│   │   ├── oportunidades/     # Listado de oportunidades
│   │   ├── aplicaciones/      # Mis aplicaciones
│   │   └── mensajes/          # Sistema de mensajes
│   ├── api/                    # API Routes
│   │   ├── auth/              # Endpoints de autenticación
│   │   ├── opportunities/     # Endpoints de oportunidades
│   │   └── applications/      # Endpoints de aplicaciones
│   ├── layout.tsx             # Layout principal
│   └── page.tsx               # Página de inicio
│
├── components/                 # Componentes React
│   ├── ui/                    # Componentes de UI base (shadcn/ui)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   ├── auth/                  # Componentes de autenticación
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── ProtectedRoute.tsx
│   ├── shared/                # Componentes compartidos
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── LoadingSpinner.tsx
│   ├── dashboard/             # Componentes del dashboard
│   │   ├── StudentDashboard.tsx
│   │   └── CompanyDashboard.tsx
│   └── oportunidades/         # Componentes de oportunidades
│       ├── OpportunityCard.tsx
│       ├── OpportunityList.tsx
│       ├── OpportunityFilters.tsx
│       └── ApplyModal.tsx
│
├── lib/                       # Utilidades y configuración
│   ├── supabase/             # Cliente de Supabase
│   │   ├── client.ts         # Cliente para navegador
│   │   └── server.ts         # Cliente para servidor
│   ├── hooks/                # React Hooks personalizados
│   │   ├── useAuth.ts
│   │   ├── useOpportunities.ts
│   │   └── useApplications.ts
│   ├── stores/               # Estado global (Zustand)
│   │   └── authStore.ts
│   ├── validations/          # Schemas de validación (Zod)
│   │   ├── auth.ts
│   │   ├── profile.ts
│   │   └── opportunity.ts
│   └── utils/                # Funciones auxiliares
│       ├── cn.ts            # Utility para clases CSS
│       └── format.ts        # Formateo de fechas, texto, etc.
│
├── types/                    # Definiciones de TypeScript
│   ├── database.types.ts    # Tipos generados de Supabase
│   └── index.ts            # Tipos exportados
│
├── config/                   # Configuración de la app
│   └── constants.ts        # Constantes globales
│
└── public/                  # Archivos estáticos
    ├── images/             # Imágenes
    └── icons/              # Iconos
```

---

## 🛠️ Stack Tecnológico

### Frontend
- **Framework:** Next.js 15.5.6 (App Router)
- **Language:** TypeScript 5.7
- **Styling:** Tailwind CSS 3.4
- **Components:** Radix UI + shadcn/ui
- **State:** Zustand 5.0
- **Data Fetching:** TanStack Query 5.62
- **Forms:** React Hook Form 7.54
- **Validation:** Zod 3.24
- **Icons:** Lucide React 0.468
- **Dates:** date-fns 4.1

### Backend
- **Database:** PostgreSQL (Supabase)
- **Auth:** Supabase Auth
- **Storage:** Supabase Storage
- **API:** Next.js API Routes

### Development
- **Package Manager:** npm
- **Linting:** ESLint
- **Type Checking:** TypeScript

---

## 🎨 Sistema de Diseño

### Colores
- **Primary:** `#00C8FF` (Sky Blue)
- **Secondary:** `#0066FF` (Ocean Blue)
- **Accent:** `#0052CC` (Link Blue)

### Tipografía
- **Font:** Inter
- **Sizes:** 12px - 48px
- **Weights:** 400, 500, 600, 700

### Componentes
Todos los componentes UI están en `components/ui/` y siguen el sistema de diseño de shadcn/ui.

---

## 🔐 Autenticación

### Flow de Autenticación
1. Usuario se registra (email + contraseña)
2. Supabase envía email de verificación
3. Usuario verifica email
4. Usuario puede hacer login
5. JWT token se almacena en cookies (httpOnly)

### Proteger Rutas
```tsx
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      {/* Contenido protegido */}
    </ProtectedRoute>
  )
}
```

### Hook de Autenticación
```tsx
import { useAuth } from '@/lib/hooks/useAuth'

function MyComponent() {
  const { user, loading, isStudent, isCompany, signOut } = useAuth()

  if (loading) return <LoadingSpinner />
  if (!user) return <Login />

  return <div>Hola {user.first_name}</div>
}
```

---

## 📊 Base de Datos

### Tablas Principales
- `users` - Usuarios (estudiantes y empresas)
- `student_profiles` - Perfiles de estudiantes
- `company_profiles` - Perfiles de empresas
- `opportunities` - Oportunidades de trabajo/prácticas
- `applications` - Aplicaciones de estudiantes
- `messages` - Sistema de mensajería
- `notifications` - Notificaciones

### Queries Comunes

**Obtener oportunidades:**
```typescript
const { data, error } = await supabase
  .from('opportunities_with_company')
  .select('*')
  .eq('status', 'active')
  .order('created_at', { ascending: false })
```

**Aplicar a oportunidad:**
```typescript
const { data, error } = await supabase
  .from('applications')
  .insert({
    opportunity_id: oppId,
    student_id: userId,
    cover_letter: coverLetter,
    status: 'submitted'
  })
```

---

## 🧪 Testing

### Usuarios de Prueba (del schema.sql)

**Estudiante:**
- Email: `student@test.com`
- Password: `password123`

**Empresa:**
- Email: `company@test.com`
- Password: `password123`

---

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio de GitHub a Vercel
2. Configura las variables de entorno en Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Deploy automático en cada push a `main`

### Build Manual
```bash
npm run build
npm run start
```

---

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar producción
npm run start

# Linting
npm run lint

# Type checking
npm run type-check
```

---

## 🔧 Configuración Adicional

### ESLint
Configurado en `.eslintrc.json` con reglas de Next.js y TypeScript.

### TypeScript
Configurado en `tsconfig.json` con paths aliases:
- `@/*` → raíz del proyecto
- `@/components/*` → carpeta components
- `@/lib/*` → carpeta lib
- `@/types/*` → carpeta types

### Tailwind
Configurado en `tailwind.config.ts` con:
- Colores personalizados de StudentBoard
- Animaciones de shadcn/ui
- Plugin de tailwindcss-animate

---

## 🐛 Troubleshooting

### Error: "Missing Supabase environment variables"
- Verifica que `.env.local` existe
- Verifica que las variables están correctamente copiadas de Supabase

### Error: "Database connection failed"
- Verifica que ejecutaste el schema.sql en Supabase
- Verifica que el proyecto de Supabase está activo

### Error de CORS
- Verifica que el dominio está en la whitelist de Supabase (Settings > API)

### Error de tipos TypeScript
- Ejecuta `npm run type-check` para ver errores
- Asegúrate de que todos los tipos en `types/` están actualizados

---

## 📚 Recursos

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zod](https://zod.dev)

---

## 🎯 Próximos Pasos

1. ✅ Configurar Supabase y variables de entorno
2. ✅ Ejecutar `npm install`
3. ✅ Ejecutar `npm run dev`
4. 📝 Implementar páginas faltantes (ver DEVELOPMENT.md)
5. 🎨 Personalizar componentes UI
6. 🧪 Agregar tests
7. 🚀 Desplegar a producción

---

**¡Tu MVP está listo para ser completado! Revisa DEVELOPMENT.md para continuar con la implementación.**
