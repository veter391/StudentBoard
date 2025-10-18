-- ============================================
-- StudentBoard - LIMPIAR TODO
-- ============================================
--
-- ADVERTENCIA: Este script ELIMINA TODOS LOS DATOS
-- Úsalo solo cuando quieras empezar desde cero
--
-- ============================================

-- Drop all triggers first
DROP TRIGGER IF EXISTS update_student_profiles_updated_at ON student_profiles;
DROP TRIGGER IF EXISTS update_company_profiles_updated_at ON company_profiles;
DROP TRIGGER IF EXISTS update_opportunities_updated_at ON opportunities;
DROP TRIGGER IF EXISTS update_opportunity_application_count ON applications;
DROP TRIGGER IF EXISTS update_conversation_on_message ON messages;
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Drop all tables (CASCADE removes dependent objects)
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS conversations CASCADE;
DROP TABLE IF EXISTS saved_opportunities CASCADE;
DROP TABLE IF EXISTS applications CASCADE;
DROP TABLE IF EXISTS opportunities CASCADE;
DROP TABLE IF EXISTS company_profiles CASCADE;
DROP TABLE IF EXISTS student_profiles CASCADE;

-- Drop all functions
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS update_application_count() CASCADE;
DROP FUNCTION IF EXISTS update_conversation_timestamp() CASCADE;
DROP FUNCTION IF EXISTS handle_new_user() CASCADE;

-- Drop all custom types
DROP TYPE IF EXISTS opportunity_type CASCADE;
DROP TYPE IF EXISTS location_type CASCADE;
DROP TYPE IF EXISTS opportunity_status CASCADE;
DROP TYPE IF EXISTS application_status CASCADE;

-- ============================================
-- BASE DE DATOS LIMPIA
-- Ahora puedes ejecutar FINAL-2-CREAR-ESQUEMA.sql
-- ============================================
