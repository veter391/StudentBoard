# StudentBoard MVP - Aplicación Next.js

> Plataforma para conectar estudiantes con oportunidades profesionales en España

## 🚀 Inicio Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.local.example .env.local
# Edita .env.local con tus credenciales de Supabase

# 3. Ejecutar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## 📚 Documentación

- **[SETUP.md](./SETUP.md)** - Guía completa de configuración e instalación
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Guía de desarrollo paso a paso
- **[../docs](../docs/)** - Documentación completa del proyecto
- **[../database](../database/)** - Schema de base de datos

## 🏗️ Estructura del Proyecto

```
studentboard-app/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Estilos globales
│   └── providers.tsx      # Context providers
│
├── components/            # Componentes React
│   ├── ui/               # Componentes base (shadcn/ui)
│   ├── auth/             # Autenticación
│   ├── shared/           # Compartidos
│   ├── dashboard/        # Dashboard
│   └── oportunidades/    # Oportunidades
│
├── lib/                  # Utilidades
│   ├── supabase/        # Cliente Supabase
│   ├── hooks/           # React Hooks
│   ├── stores/          # Zustand stores
│   ├── validations/     # Zod schemas
│   └── utils/           # Funciones auxiliares
│
├── types/               # TypeScript types
│   ├── database.types.ts
│   └── index.ts
│
├── config/              # Configuración
│   └── constants.ts
│
└── public/             # Archivos estáticos
```

## 📦 Stack Tecnológico

- **Frontend:** Next.js 15.5.6 + React 19 + TypeScript
- **Styling:** Tailwind CSS 3.4 + shadcn/ui
- **Database:** PostgreSQL (Supabase)
- **State:** Zustand + TanStack Query
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

## ✅ Estado del Proyecto

### Completado ✓
- [x] Configuración base de Next.js 15
- [x] TypeScript y tipos de base de datos
- [x] Cliente de Supabase (browser y server)
- [x] Sistema de validaciones (Zod)
- [x] Hooks personalizados (useAuth, useOpportunities)
- [x] Estructura de carpetas
- [x] Homepage funcional
- [x] Constantes y configuración

### Por Implementar
- [ ] Componentes UI (usar shadcn/ui CLI)
- [ ] Sistema de autenticación completo
- [ ] Páginas de perfil
- [ ] Dashboard de estudiante/empresa
- [ ] Sistema de aplicaciones
- [ ] Mensajería

## 🛠️ Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Ejecutar producción
npm run start

# Linting
npm run lint

# Type checking
npm run type-check
```

## 🔧 Configuración de Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Ejecuta el schema de la base de datos:
   - Copia el contenido de `../database/schema.sql`
   - Pégalo en el SQL Editor de Supabase
   - Ejecuta el script
3. Obtén tus credenciales en Settings > API
4. Actualiza `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
```

## 🎨 Agregar Componentes UI

Usa shadcn/ui CLI para agregar componentes:

```bash
# Ejemplo: Agregar button component
npx shadcn@latest add button

# Agregar múltiples componentes
npx shadcn@latest add button input card dialog select
```

## 🧪 Usuarios de Prueba

Después de ejecutar el schema SQL:

**Estudiante:**
- Email: `student@test.com`
- Password: `password123`

**Empresa:**
- Email: `company@test.com`
- Password: `password123`

## 📖 Próximos Pasos

1. **Lee [SETUP.md](./SETUP.md)** para configuración completa
2. **Lee [DEVELOPMENT.md](./DEVELOPMENT.md)** para guía de desarrollo
3. **Instala componentes UI** con shadcn/ui
4. **Implementa autenticación** siguiendo la guía
5. **Desarrolla features** según el plan en DEVELOPMENT.md

## 🚀 Deploy a Producción

### Vercel (Recomendado)

1. Push a GitHub
2. Importa el proyecto en [vercel.com](https://vercel.com)
3. Configura las variables de entorno
4. Deploy

### Build Manual

```bash
npm run build
npm run start
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Notas Importantes

- **Siempre gratis para estudiantes** - Nunca cobres a estudiantes
- **GDPR Compliance** - Respeta la privacidad de datos
- **Mobile-First** - Optimiza para móviles
- **Accesibilidad** - Sigue WCAG AA
- **Español** - Toda la UI debe estar en español

## 🐛 Troubleshooting

Ver [SETUP.md#troubleshooting](./SETUP.md#troubleshooting)

## 📞 Soporte

- Documentación: Ver carpeta `docs/`
- Issues: GitHub Issues
- Email: [Configurar tu email de soporte]

## 📄 Licencia

Este proyecto es parte de StudentBoard.

---

**¡Construyamos algo increíble para los estudiantes! 🎓🚀**
