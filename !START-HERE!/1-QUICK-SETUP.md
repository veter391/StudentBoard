# Quick Setup Guide - StudentBoard

Guía rápida para desplegar StudentBoard en producción.

---

## 1️⃣ Supabase Setup (5 min)

### Crear proyecto
1. Ve a [supabase.com](https://supabase.com) → **New Project**
2. Elige nombre, región y contraseña
3. Espera a que termine de crear (~2 min)

### Ejecutar SQL
Ve a **SQL Editor** y ejecuta los archivos en este orden:

```bash
1. database/1-LIMPIAR-TODO.sql    # Limpia tablas si existen
2. database/2-CREAR-ESQUEMA.sql   # Crea todas las tablas, triggers y RLS
3. database/3-DATOS-TEST.sql      # (Opcional) Datos de prueba
```

**IMPORTANTE:** El archivo `2-CREAR-ESQUEMA.sql` ya incluye:
- ✅ Todas las tablas con índices
- ✅ Triggers con SECURITY DEFINER (fix para aplicaciones)
- ✅ Auto-creación de perfiles al registrarse
- ✅ Políticas RLS completas

### Configurar Authentication
1. Ve a **Authentication** → **Providers**
2. Habilita **Email** provider
3. Desactiva "Confirm email" (opcional, para desarrollo rápido)

### Obtener credenciales
Ve a **Settings** → **API**:
- Copia `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
- Copia `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 2️⃣ Vercel Deployment (3 min)

### Conectar repositorio
1. Ve a [vercel.com](https://vercel.com) → **New Project**
2. Importa tu repositorio de GitHub
3. Framework Preset: **Next.js**

### Configurar Environment Variables
En **Environment Variables**, añade:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

### Deploy
1. Click **Deploy**
2. Espera ~2-3 minutos
3. Copia la URL de producción (ej: `https://tu-app.vercel.app`)

---

## 3️⃣ Configurar URLs en Supabase (1 min)

Ve a **Authentication** → **URL Configuration**:

### Site URL
```
https://tu-app.vercel.app
```

### Redirect URLs
Añade estas URLs (una por línea):
```
https://tu-app.vercel.app
https://tu-app.vercel.app/auth/callback
http://localhost:3000
http://localhost:3000/auth/callback
```

---

## ✅ Verificar que funciona

1. Abre tu app en Vercel: `https://tu-app.vercel.app`
2. Registra un usuario de prueba
3. Completa el perfil
4. Navega por las oportunidades

---

## 🚨 Troubleshooting

### Error: "Invalid redirect URL"
- Revisa que la URL esté en **Redirect URLs** en Supabase
- Asegúrate de incluir `http://` o `https://`

### Error: "Failed to fetch"
- Verifica que las variables de entorno estén bien en Vercel
- Ve a **Settings** → **Environment Variables** y redeploya

### Base de datos vacía
- Ejecuta `database/3-DATOS-TEST.sql` para datos de prueba

### Errores de permisos (RLS)
- Verifica que ejecutaste `2-CREAR-ESQUEMA.sql` completamente
- Las políticas RLS están incluidas en ese archivo

### Aplicaciones se quedan cargando
- Asegúrate de haber ejecutado `2-CREAR-ESQUEMA.sql` completo
- El trigger con SECURITY DEFINER ya está incluido

---

## 🔄 Updates y Redeploy

Cada vez que hagas cambios:

```bash
git add .
git commit -m "tu mensaje"
git push
```

Vercel redesplegará automáticamente.

---

## 📊 Monitoreo

- **Logs de Vercel**: Ve a tu proyecto → **Deployments** → click en deployment → **Logs**
- **Logs de Supabase**: Ve a tu proyecto → **Logs** → elige tabla

---

## 🎯 Próximos pasos

1. Configura dominio personalizado en Vercel (opcional)
2. Habilita autenticación con Google/GitHub en Supabase (opcional)
3. Configura email templates en Supabase → **Authentication** → **Email Templates**
4. Añade más datos de prueba o permite que empresas se registren

---

**Tiempo total: ~10 minutos** ⚡

¿Problemas? Revisa los logs en Vercel y Supabase, o abre un issue en GitHub.
