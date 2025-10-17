-- ============================================
-- SCRIPT 1: LIMPIAR TODO
-- ============================================
-- IMPORTANTE: Este script borra TODOS los datos
-- Asegúrate de hacer backup primero
-- ============================================

-- Paso 1: Borrar todas las políticas RLS primero
DO $$
DECLARE
    r RECORD;
BEGIN
    -- Borrar todas las políticas de todas las tablas
    FOR r IN (SELECT schemaname, tablename, policyname
              FROM pg_policies
              WHERE schemaname = 'public')
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I CASCADE',
                      r.policyname, r.schemaname, r.tablename);
    END LOOP;
END $$;

-- Paso 2: Deshabilitar RLS en todas las tablas
ALTER TABLE IF EXISTS student_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS company_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS opportunities DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS saved_opportunities DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS conversations DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS notifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS users DISABLE ROW LEVEL SECURITY;

-- Paso 3: Borrar todas las tablas en orden correcto (respetando foreign keys)
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS conversations CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS saved_opportunities CASCADE;
DROP TABLE IF EXISTS applications CASCADE;
DROP TABLE IF EXISTS opportunities CASCADE;
DROP TABLE IF EXISTS company_profiles CASCADE;
DROP TABLE IF EXISTS student_profiles CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS admin_logs CASCADE;
DROP TABLE IF EXISTS analytics_events CASCADE;

-- Paso 4: Borrar todas las vistas
DROP VIEW IF EXISTS opportunities_with_company CASCADE;
DROP VIEW IF EXISTS applications_with_details CASCADE;

-- Paso 5: Borrar todas las funciones
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS increment_opportunity_views(UUID) CASCADE;
DROP FUNCTION IF EXISTS update_application_count() CASCADE;
DROP FUNCTION IF EXISTS update_conversation_timestamp() CASCADE;
DROP FUNCTION IF EXISTS create_notification(UUID, VARCHAR, VARCHAR, TEXT, JSONB) CASCADE;
DROP FUNCTION IF EXISTS notify_application_status_change() CASCADE;
DROP FUNCTION IF EXISTS notify_new_message() CASCADE;

-- Paso 6: Borrar todos los tipos personalizados
DROP TYPE IF EXISTS user_role CASCADE;
DROP TYPE IF EXISTS opportunity_type CASCADE;
DROP TYPE IF EXISTS location_type CASCADE;
DROP TYPE IF EXISTS opportunity_status CASCADE;
DROP TYPE IF EXISTS application_status CASCADE;

-- ============================================
-- VERIFICACIÓN
-- ============================================
-- Si no hay errores, significa que se limpió todo correctamente
-- Ahora puedes ejecutar el script 2-CREAR-ESQUEMA.sql
