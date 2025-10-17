-- ============================================
-- MIGRACIÓN: Corregir foreign key de opportunities
-- ============================================

-- Este script cambia la foreign key de opportunities.company_id
-- de auth.users(id) a company_profiles(user_id)

-- 1. Eliminar la constraint antigua
ALTER TABLE opportunities
DROP CONSTRAINT IF EXISTS opportunities_company_id_fkey;

-- 2. Crear la nueva constraint apuntando a company_profiles
ALTER TABLE opportunities
ADD CONSTRAINT opportunities_company_id_fkey
FOREIGN KEY (company_id) REFERENCES company_profiles(user_id) ON DELETE CASCADE;

-- 3. Verificar que la constraint se creó correctamente
SELECT conname, conrelid::regclass, confrelid::regclass
FROM pg_constraint
WHERE conname = 'opportunities_company_id_fkey';

ALTER TABLE opportunities DROP CONSTRAINT IF EXISTS opportunities_company_id_fkey;
ALTER TABLE opportunities ADD CONSTRAINT opportunities_company_id_fkey FOREIGN KEY (company_id) REFERENCES company_profiles(user_id) ON DELETE CASCADE;
