# StudentBoard Database

## Overview

StudentBoard uses **PostgreSQL** via **Supabase** as the primary database. This folder contains the complete database schema, migrations, and setup instructions.

---

## Database Architecture

**Database:** PostgreSQL 15+ (via Supabase)
**ORM:** Prisma (recommended) or raw SQL
**Full-Text Search:** Built-in PostgreSQL with pg_trgm extension
**Authentication:** Supabase Auth (JWT-based)

---

## Quick Start

### 1. Set Up Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key
4. Note your database connection string

### 2. Run Database Schema

**Option A: Supabase SQL Editor (Recommended for first setup)**

1. Open your Supabase project dashboard
2. Go to SQL Editor
3. Copy the entire contents of `schema.sql`
4. Paste and execute
5. Verify tables are created in Table Editor

**Option B: psql Command Line**

```bash
psql "postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres" -f schema.sql
```

**Option C: Supabase CLI**

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link to your project
supabase link --project-ref [YOUR_PROJECT_REF]

# Push schema
supabase db push
```

### 3. Configure Environment Variables

Create `.env` file in your project root:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://[YOUR_PROJECT].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[YOUR_ANON_KEY]
SUPABASE_SERVICE_ROLE_KEY=[YOUR_SERVICE_ROLE_KEY]

# Database (for direct connection if needed)
DATABASE_URL=postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres
```

---

## Database Schema

### Core Tables

**Users & Authentication:**
- `users` - User accounts (students, companies, admins)
- `student_profiles` - Student profile information
- `company_profiles` - Company profile information

**Opportunities & Applications:**
- `opportunities` - Job/internship listings
- `applications` - Student applications to opportunities
- `saved_opportunities` - Bookmarked opportunities

**Communication:**
- `conversations` - Message threads between students and companies
- `messages` - Individual messages
- `notifications` - User notifications

**Analytics:**
- `analytics_events` - Event tracking for product analytics
- `admin_logs` - Admin action logging

### Custom Types (Enums)

```sql
user_role: 'student' | 'company' | 'admin'
opportunity_type: 'internship' | 'part-time' | 'entry-level'
location_type: 'remote' | 'onsite' | 'hybrid'
opportunity_status: 'draft' | 'active' | 'closed' | 'expired'
application_status: 'submitted' | 'reviewing' | 'accepted' | 'rejected'
```

---

## Key Features

### 1. Full-Text Search

Built-in PostgreSQL full-text search on:
- Opportunity titles and descriptions
- Student profiles (bio, university, degree)
- Company profiles (name, description)

**Example Query:**
```sql
SELECT * FROM opportunities
WHERE to_tsvector('spanish', title || ' ' || description) @@ to_tsquery('spanish', 'engineer');
```

### 2. Row Level Security (RLS)

Supabase RLS policies enforce data access:
- Students can only view/edit their own profiles
- Companies can only edit their own opportunities
- Users can only see messages in their conversations
- Admins have full access (configure via Supabase dashboard)

**Note:** RLS uses `auth.uid()` which comes from Supabase Auth JWT

### 3. Automatic Triggers

**Auto-update timestamps:**
- `updated_at` columns auto-update on row changes

**Auto-update counts:**
- `application_count` on opportunities increments/decrements automatically
- `view_count` updated via function call

**Auto-create notifications:**
- Application status changes trigger notifications
- New messages trigger notifications

### 4. Indexes for Performance

All foreign keys are indexed.
Composite indexes for common query patterns:
- `(status, type, created_at)` on opportunities
- `(student_id, status)` on applications
- Full-text search indexes on searchable fields

---

## Common Queries

### Get Active Opportunities

```sql
SELECT
    o.*,
    cp.company_name,
    cp.logo_url
FROM opportunities o
JOIN company_profiles cp ON o.company_id = cp.user_id
WHERE o.status = 'active'
  AND o.deleted_at IS NULL
  AND (o.deadline > NOW() OR o.deadline IS NULL)
ORDER BY o.created_at DESC;
```

### Get Student Applications with Details

```sql
SELECT
    a.id,
    a.status,
    a.applied_at,
    o.title AS opportunity_title,
    cp.company_name,
    cp.logo_url
FROM applications a
JOIN opportunities o ON a.opportunity_id = o.id
JOIN company_profiles cp ON o.company_id = cp.user_id
WHERE a.student_id = '[STUDENT_ID]'
ORDER BY a.applied_at DESC;
```

### Search Opportunities

```sql
SELECT * FROM opportunities
WHERE
    to_tsvector('spanish', title || ' ' || description) @@ to_tsquery('spanish', 'developer')
    AND status = 'active'
    AND deleted_at IS NULL
ORDER BY created_at DESC;
```

### Get Unread Notifications

```sql
SELECT * FROM notifications
WHERE user_id = '[USER_ID]'
  AND read_at IS NULL
ORDER BY created_at DESC;
```

---

## Functions

### Increment Opportunity Views

```sql
SELECT increment_opportunity_views('[OPPORTUNITY_ID]');
```

### Create Notification

```sql
SELECT create_notification(
    '[USER_ID]',
    'new_message',
    'You have a new message',
    'John Doe sent you a message',
    '{"conversation_id": "abc-123"}'::jsonb
);
```

---

## Migrations

For schema changes after initial setup, create migration files:

**File naming:** `YYYYMMDD_description.sql`

**Example:** `20251018_add_scholarship_type.sql`

```sql
-- Add scholarship type to opportunity_type enum
ALTER TYPE opportunity_type ADD VALUE 'scholarship';

-- Add new column
ALTER TABLE opportunities ADD COLUMN scholarship_amount VARCHAR(100);
```

**Run migration:**
```bash
psql "postgresql://..." -f migrations/20251018_add_scholarship_type.sql
```

---

## Backup & Recovery

### Automatic Backups (Supabase)

Supabase automatically backs up your database daily.
- Free tier: 7-day retention
- Pro tier: 30-day retention
- Restore via Supabase dashboard

### Manual Backup

```bash
# Full database dump
pg_dump "postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres" > backup.sql

# Restore from backup
psql "postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres" < backup.sql
```

---

## Performance Optimization

### 1. Query Performance

**Use EXPLAIN ANALYZE to check slow queries:**
```sql
EXPLAIN ANALYZE
SELECT * FROM opportunities
WHERE status = 'active'
ORDER BY created_at DESC
LIMIT 20;
```

**Add indexes for slow queries:**
```sql
CREATE INDEX idx_custom ON table_name(column_name);
```

### 2. Connection Pooling

For production, use connection pooling:
- Supabase provides built-in connection pooling
- Use `[PROJECT].pooler.supabase.com` for pooled connections
- Recommended for serverless environments (Vercel, Netlify)

### 3. Monitoring

**Via Supabase Dashboard:**
- Database > Logs: Query performance
- Database > Metrics: CPU, Memory, Connections

**Set up alerts for:**
- High query times (>1s)
- High connection count (>80% of limit)
- Storage approaching limit

---

## Testing

### Seed Data

The schema includes test data:
- Test student: `student@test.com` / `password123`
- Test company: `company@test.com` / `password123`
- One test opportunity

**Note:** Remove seed data before production deployment!

```sql
DELETE FROM opportunities WHERE company_id = '22222222-2222-2222-2222-222222222222';
DELETE FROM student_profiles WHERE user_id = '11111111-1111-1111-1111-111111111111';
DELETE FROM company_profiles WHERE user_id = '22222222-2222-2222-2222-222222222222';
DELETE FROM users WHERE id IN ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222');
```

### Reset Database (Development Only)

```sql
-- WARNING: This deletes all data!

DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;

-- Then re-run schema.sql
```

---

## Security

### 1. Row Level Security (RLS)

RLS is **enabled by default** on all tables.

**Test RLS policies:**
```sql
-- Set user context (simulates authenticated user)
SET request.jwt.claim.sub = '[USER_ID]';

-- Run query (will respect RLS policies)
SELECT * FROM opportunities;
```

### 2. Service Role Key

⚠️ **NEVER expose service role key in frontend code!**

- Service role key **bypasses RLS**
- Only use in backend/server-side code
- Store in environment variables

### 3. SQL Injection Prevention

Always use parameterized queries:

**❌ Bad (SQL injection risk):**
```javascript
const query = `SELECT * FROM users WHERE email = '${userEmail}'`;
```

**✅ Good (safe):**
```javascript
const { data } = await supabase
  .from('users')
  .select('*')
  .eq('email', userEmail);
```

---

## Supabase-Specific Features

### 1. Realtime Subscriptions

Listen to database changes in real-time:

```javascript
// Listen to new opportunities
const channel = supabase
  .channel('opportunities')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'opportunities'
  }, (payload) => {
    console.log('New opportunity:', payload.new);
  })
  .subscribe();
```

### 2. Storage Integration

Supabase Storage for files (CVs, photos):

```javascript
// Upload CV
const { data, error } = await supabase.storage
  .from('cvs')
  .upload(`${userId}/cv.pdf`, file);

// Get public URL
const { publicURL } = supabase.storage
  .from('cvs')
  .getPublicUrl(`${userId}/cv.pdf`);
```

### 3. Edge Functions

For complex operations, use Supabase Edge Functions (Deno runtime):

```typescript
// /functions/send-application-email/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  const { applicationId } = await req.json()

  // Send email logic

  return new Response(JSON.stringify({ success: true }))
})
```

---

## Troubleshooting

### Connection Issues

**Error: "Connection refused"**
- Check DATABASE_URL is correct
- Verify Supabase project is running
- Check firewall/network settings

**Error: "Too many connections"**
- Use connection pooling (pooler.supabase.com)
- Close connections after use
- Upgrade Supabase plan if needed

### RLS Issues

**Error: "new row violates row-level security policy"**
- Ensure `auth.uid()` matches user_id in request
- Check RLS policies are correct
- Use service role key for admin operations (backend only)

### Performance Issues

**Slow queries:**
1. Check indexes exist for WHERE/JOIN columns
2. Use EXPLAIN ANALYZE to identify bottlenecks
3. Consider denormalization for read-heavy queries
4. Add caching layer (Redis) if needed

---

## Production Checklist

Before going live:

- [ ] Remove seed data
- [ ] Review and test all RLS policies
- [ ] Set up automated backups
- [ ] Enable connection pooling
- [ ] Add monitoring and alerts
- [ ] Review and optimize indexes
- [ ] Test disaster recovery process
- [ ] Rotate all credentials
- [ ] Enable SSL for all connections
- [ ] Set up staging environment with copy of schema

---

## Resources

**Supabase Docs:** https://supabase.com/docs
**PostgreSQL Docs:** https://www.postgresql.org/docs/
**Full-Text Search:** https://www.postgresql.org/docs/current/textsearch.html
**Row Level Security:** https://supabase.com/docs/guides/auth/row-level-security

---

## Support

For database issues:
1. Check Supabase dashboard logs
2. Review this README
3. Check schema.sql comments
4. Supabase Discord: https://discord.supabase.com
5. Create issue in project repository

---

**Database Version:** 1.0
**Last Updated:** October 2025
**PostgreSQL Version:** 15+
**Supabase Compatibility:** ✅ Fully compatible
