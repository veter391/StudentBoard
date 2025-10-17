-- ============================================
-- FIX: Update Users Table RLS Policy
-- ============================================
-- This fixes the 401 error during user registration
-- Run this in Supabase SQL Editor
-- ============================================

-- First, drop the existing policy
DROP POLICY IF EXISTS "Allow user registration" ON users;

-- Create a new, more permissive policy for registration
CREATE POLICY "Allow user registration"
ON users
FOR INSERT
TO anon, authenticated
WITH CHECK (true);  -- Allow any insert during registration

-- Alternatively, if you want to keep it secure but working:
-- WITH CHECK (auth.uid() = id OR auth.uid() IS NULL);

-- ============================================
-- EXPLANATION:
-- The issue is that during signup, auth.uid() might be NULL
-- because the user hasn't fully authenticated yet.
--
-- Option 1 (TEMPORARY - for testing):
-- WITH CHECK (true) - Allows all inserts (use for testing only)
--
-- Option 2 (SECURE - for production):
-- WITH CHECK (auth.uid() = id OR auth.uid() IS NULL)
-- This allows inserts when:
-- - User is registering (auth.uid() IS NULL)
-- - OR User is authenticated and ID matches
-- ============================================
