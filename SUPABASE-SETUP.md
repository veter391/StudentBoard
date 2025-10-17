# Supabase Setup Guide for StudentBoard

## Problem: 401 Unauthorized Error

If you're getting a **401 Unauthorized** error when trying to register users, it's because Supabase Row Level Security (RLS) is blocking the database operations.

## Solution: Configure RLS Policies

### Step 1: Go to Supabase Dashboard

1. Open your Supabase project: https://supabase.com/dashboard
2. Go to **SQL Editor** in the left sidebar

### Step 2: Run These SQL Commands

Copy and paste these commands one by one into the SQL Editor and click "Run":

```sql
-- ============================================
-- USERS TABLE RLS POLICIES
-- ============================================

-- Enable RLS on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow anyone to insert during registration (anon users)
CREATE POLICY "Allow user registration"
ON users
FOR INSERT
TO anon, authenticated
WITH CHECK (auth.uid() = id);

-- Policy 2: Allow users to read their own data
CREATE POLICY "Users can read own data"
ON users
FOR SELECT
TO authenticated
USING (auth.uid() = id);

-- Policy 3: Allow users to update their own data
CREATE POLICY "Users can update own data"
ON users
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- ============================================
-- STUDENT_PROFILES TABLE RLS POLICIES
-- ============================================

ALTER TABLE student_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can insert own profile"
ON student_profiles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Students can read own profile"
ON student_profiles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Students can update own profile"
ON student_profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- ============================================
-- COMPANY_PROFILES TABLE RLS POLICIES
-- ============================================

ALTER TABLE company_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Companies can insert own profile"
ON company_profiles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Companies can read own profile"
ON company_profiles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Companies can update own profile"
ON company_profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Allow public to read company profiles (for showing in opportunities)
CREATE POLICY "Public can read company profiles"
ON company_profiles
FOR SELECT
TO anon, authenticated
USING (true);

-- ============================================
-- OPPORTUNITIES TABLE RLS POLICIES
-- ============================================

ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;

-- Anyone can read active opportunities
CREATE POLICY "Public can read active opportunities"
ON opportunities
FOR SELECT
TO anon, authenticated
USING (status = 'active');

-- Companies can insert their own opportunities
CREATE POLICY "Companies can create opportunities"
ON opportunities
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = company_id);

-- Companies can update their own opportunities
CREATE POLICY "Companies can update own opportunities"
ON opportunities
FOR UPDATE
TO authenticated
USING (auth.uid() = company_id)
WITH CHECK (auth.uid() = company_id);

-- Companies can delete their own opportunities
CREATE POLICY "Companies can delete own opportunities"
ON opportunities
FOR DELETE
TO authenticated
USING (auth.uid() = company_id);

-- ============================================
-- APPLICATIONS TABLE RLS POLICIES
-- ============================================

ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Students can insert applications
CREATE POLICY "Students can create applications"
ON applications
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = student_id);

-- Students can read their own applications
CREATE POLICY "Students can read own applications"
ON applications
FOR SELECT
TO authenticated
USING (auth.uid() = student_id);

-- Companies can read applications for their opportunities
CREATE POLICY "Companies can read applications for own opportunities"
ON applications
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM opportunities
    WHERE opportunities.id = applications.opportunity_id
    AND opportunities.company_id = auth.uid()
  )
);

-- Companies can update application status
CREATE POLICY "Companies can update application status"
ON applications
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM opportunities
    WHERE opportunities.id = applications.opportunity_id
    AND opportunities.company_id = auth.uid()
  )
);

-- ============================================
-- SAVED_OPPORTUNITIES TABLE RLS POLICIES
-- ============================================

ALTER TABLE saved_opportunities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their saved opportunities"
ON saved_opportunities
FOR ALL
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- ============================================
-- MESSAGES TABLE RLS POLICIES (if exists)
-- ============================================

-- Only run if you have a messages table
-- ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- CREATE POLICY "Users can read their messages"
-- ON messages
-- FOR SELECT
-- TO authenticated
-- USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

-- CREATE POLICY "Users can send messages"
-- ON messages
-- FOR INSERT
-- TO authenticated
-- WITH CHECK (auth.uid() = sender_id);
```

### Step 3: Verify Policies

After running the SQL commands:

1. Go to **Authentication** → **Policies** in Supabase
2. Check that each table has RLS enabled
3. Verify policies are created for each table

## Quick Test (Optional - NOT for Production)

If you want to temporarily disable RLS for testing ONLY:

```sql
-- TEMPORARY - NOT SECURE FOR PRODUCTION
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE student_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE company_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities DISABLE ROW LEVEL SECURITY;
ALTER TABLE applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE saved_opportunities DISABLE ROW LEVEL SECURITY;
```

⚠️ **WARNING**: Disabling RLS makes your data publicly accessible. Only do this for local testing!

## Expected Behavior After Setup

✅ Users can register (create account)
✅ Users can only see/edit their own data
✅ Students can apply to opportunities
✅ Companies can create and manage opportunities
✅ Companies can see applications for their opportunities
✅ Everyone can browse active opportunities

## Troubleshooting

### Error: "new row violates row-level security policy"
- Make sure you're logged in when trying to access protected data
- Check that the policy allows the operation you're trying to perform

### Error: "permission denied for table users"
- RLS is enabled but no policies are set
- Run the SQL commands above to create the policies

### Error: "duplicate key value violates unique constraint"
- The user already exists in the database
- Try with a different email

## Need Help?

Check the Supabase documentation:
- https://supabase.com/docs/guides/auth/row-level-security
- https://supabase.com/docs/guides/database/postgres/row-level-security

---

**After setting up these policies, try registering again. The 401 error should be resolved!** ✅
