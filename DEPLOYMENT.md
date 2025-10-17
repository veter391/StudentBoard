# StudentBoard - Guía de Deployment a Producción

Esta guía cubre el proceso completo de deployment de StudentBoard a producción usando Vercel (recomendado) u otras plataformas.

## 📋 Pre-Deployment Checklist

Antes de deployar, verifica que:

### Código
- [ ] ✅ Build exitoso localmente (`npm run build`)
- [ ] ✅ Sin errores de TypeScript (`npm run type-check`)
- [ ] ✅ Sin errores de ESLint críticos (`npm run lint`)
- [ ] ✅ Todos los componentes funcionan correctamente
- [ ] ✅ Rutas protegidas funcionan
- [ ] ✅ Upload de archivos funciona

### Base de Datos
- [ ] ✅ Schema SQL ejecutado en Supabase
- [ ] ✅ Storage buckets creados
- [ ] ✅ RLS policies habilitadas
- [ ] ✅ Test users creados

### Configuración
- [ ] ✅ Variables de entorno configuradas
- [ ] ✅ .env.local.example actualizado
- [ ] ✅ .gitignore incluye .env.local
- [ ] ✅ Documentación actualizada

### Testing
- [ ] ✅ Registro de usuario funciona
- [ ] ✅ Login funciona
- [ ] ✅ Creación de perfil funciona
- [ ] ✅ Aplicaciones funcionan
- [ ] ✅ Dashboards cargan correctamente
- [ ] ✅ Responsive en mobile

---

## 🚀 Opción 1: Deploy en Vercel (Recomendado)

Vercel es la plataforma recomendada por Next.js y ofrece:
- Deploy automático desde Git
- SSL gratis
- Edge functions
- Analytics
- Preview deployments
- Free tier generoso

### Paso 1: Preparar el Repositorio

```bash
# 1. Inicializar Git (si no lo has hecho)
git init

# 2. Agregar todos los archivos
git add .

# 3. Commit inicial
git commit -m "Initial commit - StudentBoard MVP v1.0"

# 4. Crear repositorio en GitHub
# Ve a github.com y crea un nuevo repositorio

# 5. Conectar con GitHub
git branch -M main
git remote add origin https://github.com/tu-usuario/studentboard.git
git push -u origin main
```

### Paso 2: Configurar Vercel

1. **Crear cuenta en Vercel**
   - Ve a [vercel.com](https://vercel.com)
   - Regístrate con tu cuenta de GitHub

2. **Importar proyecto**
   - Click en "Add New Project"
   - Selecciona tu repositorio de StudentBoard
   - Click en "Import"

3. **Configurar el proyecto**
   ```
   Framework Preset: Next.js
   Root Directory: ./
   Build Command: npm run build
   Output Directory: .next
   Install Command: npm install
   ```

### Paso 3: Configurar Variables de Entorno

En Vercel > Settings > Environment Variables, agrega:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-publica
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key-privada

# App
NEXT_PUBLIC_APP_URL=https://tu-dominio.vercel.app

# Optional: Analytics
NEXT_PUBLIC_GA_ID=tu-google-analytics-id (opcional)
```

**IMPORTANTE:**
- Configura las variables para `Production`, `Preview`, y `Development`
- NUNCA compartas el `SUPABASE_SERVICE_ROLE_KEY` públicamente

### Paso 4: Deploy

```bash
# Vercel desplegará automáticamente cuando hagas push
git add .
git commit -m "feat: Deploy to production"
git push origin main

# O deploy manual con Vercel CLI
npm i -g vercel
vercel --prod
```

### Paso 5: Configurar Dominio Personalizado (Opcional)

1. Ve a Vercel > Settings > Domains
2. Agrega tu dominio (ej: studentboard.es)
3. Configura los DNS según las instrucciones de Vercel
4. Espera a que el SSL se genere (~5 minutos)

### Paso 6: Configurar Supabase para Producción

En Supabase > Authentication > URL Configuration:

```
Site URL: https://tu-dominio.vercel.app
Redirect URLs: https://tu-dominio.vercel.app/**
```

### Paso 7: Verificar Deployment

1. Abre tu URL de producción
2. Verifica que el homepage carga
3. Intenta registrarte
4. Completa un perfil
5. Publica/aplica a una oportunidad
6. Verifica el dashboard

---

## 🐳 Opción 2: Deploy con Docker

### Dockerfile

Crea un `Dockerfile` en la raíz:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  studentboard:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
      - SUPABASE_SERVICE_ROLE_KEY=${SUPABASE_SERVICE_ROLE_KEY}
      - NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL}
    restart: unless-stopped
```

### Deploy

```bash
# Build
docker-compose build

# Run
docker-compose up -d

# Ver logs
docker-compose logs -f
```

---

## ☁️ Opción 3: Deploy en Netlify

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# Configurar variables de entorno en Netlify dashboard
```

---

## 🔧 Configuración Post-Deployment

### 1. Configurar Supabase Storage

```sql
-- Ejecutar en Supabase SQL Editor
-- Ver database/storage-setup.sql
```

### 2. Configurar Email Templates (Opcional)

En Supabase > Authentication > Email Templates:
- Customize los templates de verificación
- Agrega tu logo y branding
- Ajusta los textos a español

### 3. Configurar Webhooks (Opcional)

Para notificaciones externas:

```typescript
// app/api/webhooks/supabase/route.ts
export async function POST(request: Request) {
  const payload = await request.json()

  // Handle webhook events
  // Ej: enviar emails, notificaciones push, etc.

  return new Response('OK', { status: 200 })
}
```

### 4. Configurar Monitoring

**Vercel Analytics:**
```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

**Sentry (Opcional):**
```bash
npm install @sentry/nextjs

# Seguir instrucciones en https://docs.sentry.io/platforms/javascript/guides/nextjs/
```

---

## 📊 Monitoring y Analytics

### Métricas Clave a Monitorear

1. **Performance**
   - Page load time
   - Time to First Byte (TTFB)
   - Largest Contentful Paint (LCP)
   - Cumulative Layout Shift (CLS)

2. **Funcionalidad**
   - Tasa de registro
   - Tasa de completación de perfil
   - Aplicaciones por usuario
   - Tasa de conversión

3. **Errores**
   - JavaScript errors
   - API errors
   - Database errors
   - Authentication errors

### Herramientas Recomendadas

- **Vercel Analytics** - Métricas de performance
- **Google Analytics 4** - Comportamiento de usuarios
- **Sentry** - Error tracking
- **LogRocket** - Session replay (opcional)

---

## 🔒 Seguridad en Producción

### Checklist de Seguridad

- [ ] HTTPS habilitado (automático en Vercel)
- [ ] Variables de entorno seguras
- [ ] RLS policies habilitadas en Supabase
- [ ] CORS configurado correctamente
- [ ] Rate limiting en API routes
- [ ] Input validation con Zod
- [ ] SQL injection protection (parameterized queries)
- [ ] XSS protection (React escapa por defecto)
- [ ] CSRF tokens (Next.js maneja automáticamente)

### Configurar Rate Limiting

```typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const rateLimit = new Map<string, number[]>()

export function middleware(request: NextRequest) {
  const ip = request.ip ?? 'unknown'
  const now = Date.now()
  const windowMs = 60 * 1000 // 1 minuto
  const maxRequests = 100

  if (!rateLimit.has(ip)) {
    rateLimit.set(ip, [])
  }

  const requests = rateLimit.get(ip)!.filter(time => now - time < windowMs)

  if (requests.length >= maxRequests) {
    return new NextResponse('Too Many Requests', { status: 429 })
  }

  requests.push(now)
  rateLimit.set(ip, requests)

  return NextResponse.next()
}
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions (Opcional)

Crea `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Type check
        run: npm run type-check

      - name: Lint
        run: npm run lint

      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 🧪 Testing en Producción

### 1. Smoke Tests

```bash
# Test básico
curl https://tu-dominio.vercel.app

# Test API
curl https://tu-dominio.vercel.app/api/health

# Test con autenticación
curl -X POST https://tu-dominio.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### 2. End-to-End Tests (Opcional)

```bash
# Instalar Playwright
npm install -D @playwright/test

# Crear tests
# tests/e2e/registration.spec.ts
```

---

## 📈 Escalabilidad

### Optimizaciones para Escalar

1. **Database**
   - Indexes optimizados ✅ (ya implementados)
   - Connection pooling (Supabase maneja automáticamente)
   - Partitioning de analytics_events por fecha

2. **Caching**
   ```typescript
   // Usar React Server Components para caching automático
   // O implementar Redis para caching manual
   ```

3. **CDN**
   - Assets estáticos servidos por Vercel Edge Network ✅
   - Imágenes optimizadas con next/image ✅

4. **Load Balancing**
   - Vercel maneja automáticamente ✅

---

## 🐛 Troubleshooting en Producción

### Error: "Cannot connect to Supabase"

```bash
# Verificar variables de entorno
vercel env list

# Verificar que Supabase URL permite el dominio
# Supabase > Settings > API > API Settings
```

### Error: "Build failed"

```bash
# Ver logs en Vercel
vercel logs

# Verificar localmente
npm run build

# Limpiar caché
rm -rf .next
npm run build
```

### Error: "Database timeout"

```sql
-- Verificar conexiones activas
SELECT count(*) FROM pg_stat_activity;

-- Cerrar conexiones idle
SELECT pg_terminate_backend(pid)
FROM pg_stat_activity
WHERE datname = 'postgres'
AND state = 'idle';
```

---

## 📞 Soporte Post-Deployment

### Recursos
- Vercel Status: https://www.vercel-status.com/
- Supabase Status: https://status.supabase.com/
- Next.js Docs: https://nextjs.org/docs

### Contactos de Emergencia
- DevOps Lead: [email]
- Database Admin: [email]
- Product Owner: [email]

---

## 🎉 Deployment Exitoso

Si llegaste aquí, ¡felicidades! Tu aplicación StudentBoard está en producción. 🚀

### Próximos Pasos

1. ✅ Monitorear las métricas en Vercel
2. ✅ Revisar logs diariamente la primera semana
3. ✅ Recopilar feedback de usuarios beta
4. ✅ Iterar basado en analytics
5. ✅ Planificar features post-MVP

---

**¿Necesitas ayuda?** Revisa la documentación en [docs/](docs/) o abre un issue en GitHub.

**¡Éxito con tu lanzamiento! 🎓💙**
