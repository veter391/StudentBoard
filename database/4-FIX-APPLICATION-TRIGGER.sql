-- ============================================
-- Fix Application Count Trigger
-- ============================================
--
-- PROBLEMA:
-- Cuando un estudiante crea una aplicación, el trigger intenta
-- actualizar opportunities.application_count pero falla debido a RLS.
--
-- SOLUCIÓN:
-- Recrear la función con SECURITY DEFINER para ejecutar con
-- privilegios del owner (bypassing RLS).
-- ============================================

-- Drop existing function and trigger
DROP TRIGGER IF EXISTS update_opportunity_application_count ON applications;
DROP FUNCTION IF EXISTS update_application_count();

-- Create function with SECURITY DEFINER
CREATE OR REPLACE FUNCTION update_application_count()
RETURNS TRIGGER
SECURITY DEFINER  -- This makes the function run with owner privileges
SET search_path = public
AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE opportunities
        SET application_count = application_count + 1
        WHERE id = NEW.opportunity_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE opportunities
        SET application_count = application_count - 1
        WHERE id = OLD.opportunity_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Recreate trigger
CREATE TRIGGER update_opportunity_application_count
    AFTER INSERT OR DELETE ON applications
    FOR EACH ROW
    EXECUTE FUNCTION update_application_count();

-- ============================================
-- IMPORTANT:
-- Run this in Supabase SQL Editor to fix the hanging application issue
-- ============================================
