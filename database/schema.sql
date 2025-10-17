-- StudentBoard Database Schema for Supabase (PostgreSQL)
-- Version: 1.0
-- Last Updated: October 2025

-- ============================================
-- EXTENSIONS
-- ============================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable full-text search
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================
-- CUSTOM TYPES
-- ============================================

-- User roles
CREATE TYPE user_role AS ENUM ('student', 'company', 'admin');

-- Opportunity types
CREATE TYPE opportunity_type AS ENUM ('internship', 'part-time', 'entry-level');

-- Location types
CREATE TYPE location_type AS ENUM ('remote', 'onsite', 'hybrid');

-- Opportunity status
CREATE TYPE opportunity_status AS ENUM ('draft', 'active', 'closed', 'expired');

-- Application status
CREATE TYPE application_status AS ENUM ('submitted', 'reviewing', 'accepted', 'rejected');

-- ============================================
-- USERS TABLE
-- ============================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email_verified BOOLEAN DEFAULT FALSE,
    email_verification_token VARCHAR(255),
    password_reset_token VARCHAR(255),
    password_reset_expires TIMESTAMPTZ,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,

    -- Constraints
    CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Indexes for users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_users_deleted_at ON users(deleted_at) WHERE deleted_at IS NULL;

-- ============================================
-- STUDENT PROFILES TABLE
-- ============================================

CREATE TABLE student_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    bio TEXT,
    university VARCHAR(255),
    degree VARCHAR(255),
    graduation_year INTEGER,
    skills TEXT[], -- Array of skills
    profile_photo_url TEXT,
    cv_url TEXT,
    location VARCHAR(255),
    github_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    portfolio_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    -- Constraints
    CONSTRAINT graduation_year_valid CHECK (graduation_year >= 2020 AND graduation_year <= 2040)
);

-- Indexes for student profiles
CREATE INDEX idx_student_profiles_user_id ON student_profiles(user_id);
CREATE INDEX idx_student_profiles_university ON student_profiles(university);
CREATE INDEX idx_student_profiles_graduation_year ON student_profiles(graduation_year);
CREATE INDEX idx_student_profiles_skills ON student_profiles USING GIN(skills);
CREATE INDEX idx_student_profiles_location ON student_profiles(location);

-- Full-text search on student profiles
CREATE INDEX idx_student_profiles_search ON student_profiles
    USING GIN(to_tsvector('spanish', COALESCE(bio, '') || ' ' || COALESCE(university, '') || ' ' || COALESCE(degree, '')));

-- ============================================
-- COMPANY PROFILES TABLE
-- ============================================

CREATE TABLE company_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    industry VARCHAR(100),
    company_size VARCHAR(50), -- e.g., "1-10", "10-50", "50-100", "100-500", "500+"
    description TEXT,
    website VARCHAR(255),
    logo_url TEXT,
    location VARCHAR(255),
    founded_year INTEGER,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    -- Constraints
    CONSTRAINT founded_year_valid CHECK (founded_year >= 1900 AND founded_year <= EXTRACT(YEAR FROM NOW()))
);

-- Indexes for company profiles
CREATE INDEX idx_company_profiles_user_id ON company_profiles(user_id);
CREATE INDEX idx_company_profiles_company_name ON company_profiles(company_name);
CREATE INDEX idx_company_profiles_industry ON company_profiles(industry);
CREATE INDEX idx_company_profiles_location ON company_profiles(location);
CREATE INDEX idx_company_profiles_verified ON company_profiles(verified);

-- Full-text search on company profiles
CREATE INDEX idx_company_profiles_search ON company_profiles
    USING GIN(to_tsvector('spanish', COALESCE(company_name, '') || ' ' || COALESCE(description, '')));

-- ============================================
-- OPPORTUNITIES TABLE
-- ============================================

CREATE TABLE opportunities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    type opportunity_type NOT NULL,
    location VARCHAR(255) NOT NULL,
    location_type location_type NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT[], -- Array of requirements
    responsibilities TEXT[], -- Array of responsibilities
    benefits TEXT[], -- Array of benefits
    salary_range VARCHAR(100),
    duration VARCHAR(100), -- e.g., "3 months", "6 months", "1 year"
    start_date DATE,
    deadline TIMESTAMPTZ,
    status opportunity_status DEFAULT 'active',
    view_count INTEGER DEFAULT 0,
    application_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,

    -- Constraints
    CONSTRAINT deadline_in_future CHECK (deadline > NOW() OR deadline IS NULL),
    CONSTRAINT start_date_valid CHECK (start_date >= CURRENT_DATE OR start_date IS NULL)
);

-- Indexes for opportunities
CREATE INDEX idx_opportunities_company_id ON opportunities(company_id);
CREATE INDEX idx_opportunities_type ON opportunities(type);
CREATE INDEX idx_opportunities_location ON opportunities(location);
CREATE INDEX idx_opportunities_status ON opportunities(status);
CREATE INDEX idx_opportunities_deadline ON opportunities(deadline);
CREATE INDEX idx_opportunities_created_at ON opportunities(created_at DESC);
CREATE INDEX idx_opportunities_requirements ON opportunities USING GIN(requirements);
CREATE INDEX idx_opportunities_deleted_at ON opportunities(deleted_at) WHERE deleted_at IS NULL;

-- Full-text search on opportunities
CREATE INDEX idx_opportunities_search ON opportunities
    USING GIN(to_tsvector('spanish', COALESCE(title, '') || ' ' || COALESCE(description, '')));

-- Composite index for common queries
CREATE INDEX idx_opportunities_status_type_created ON opportunities(status, type, created_at DESC) WHERE deleted_at IS NULL;

-- ============================================
-- APPLICATIONS TABLE
-- ============================================

CREATE TABLE applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    opportunity_id UUID NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    cover_letter TEXT,
    status application_status DEFAULT 'submitted',
    company_note TEXT, -- Internal note from company
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    -- Prevent duplicate applications
    CONSTRAINT unique_application UNIQUE(opportunity_id, student_id)
);

-- Indexes for applications
CREATE INDEX idx_applications_opportunity_id ON applications(opportunity_id);
CREATE INDEX idx_applications_student_id ON applications(student_id);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_applied_at ON applications(applied_at DESC);

-- Composite index for common queries
CREATE INDEX idx_applications_student_status ON applications(student_id, status);
CREATE INDEX idx_applications_opportunity_status ON applications(opportunity_id, status);

-- ============================================
-- SAVED OPPORTUNITIES TABLE
-- ============================================

CREATE TABLE saved_opportunities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    opportunity_id UUID NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    saved_at TIMESTAMPTZ DEFAULT NOW(),

    -- Prevent duplicate saves
    CONSTRAINT unique_saved_opportunity UNIQUE(student_id, opportunity_id)
);

-- Indexes for saved opportunities
CREATE INDEX idx_saved_opportunities_student_id ON saved_opportunities(student_id);
CREATE INDEX idx_saved_opportunities_opportunity_id ON saved_opportunities(opportunity_id);
CREATE INDEX idx_saved_opportunities_saved_at ON saved_opportunities(saved_at DESC);

-- ============================================
-- CONVERSATIONS TABLE
-- ============================================

CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    opportunity_id UUID NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    last_message_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    -- Prevent duplicate conversations for same opportunity
    CONSTRAINT unique_conversation UNIQUE(student_id, company_id, opportunity_id)
);

-- Indexes for conversations
CREATE INDEX idx_conversations_student_id ON conversations(student_id);
CREATE INDEX idx_conversations_company_id ON conversations(company_id);
CREATE INDEX idx_conversations_opportunity_id ON conversations(opportunity_id);
CREATE INDEX idx_conversations_last_message_at ON conversations(last_message_at DESC);

-- ============================================
-- MESSAGES TABLE
-- ============================================

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),

    -- Constraints
    CONSTRAINT content_not_empty CHECK (LENGTH(TRIM(content)) > 0)
);

-- Indexes for messages
CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX idx_messages_read_at ON messages(read_at) WHERE read_at IS NULL;

-- ============================================
-- NOTIFICATIONS TABLE
-- ============================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(100) NOT NULL, -- e.g., 'application_status_changed', 'new_message', 'new_opportunity'
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB, -- Additional data (opportunity_id, application_id, etc.)
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for notifications
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read_at ON notifications(read_at) WHERE read_at IS NULL;
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX idx_notifications_type ON notifications(type);

-- ============================================
-- ANALYTICS EVENTS TABLE
-- ============================================

CREATE TABLE analytics_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    session_id VARCHAR(255),
    event_type VARCHAR(100) NOT NULL,
    event_properties JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for analytics
CREATE INDEX idx_analytics_events_user_id ON analytics_events(user_id);
CREATE INDEX idx_analytics_events_event_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_events_created_at ON analytics_events(created_at DESC);

-- Partitioning analytics by month (optional, for performance at scale)
-- CREATE TABLE analytics_events_2025_10 PARTITION OF analytics_events
--     FOR VALUES FROM ('2025-10-01') TO ('2025-11-01');

-- ============================================
-- ADMIN LOGS TABLE
-- ============================================

CREATE TABLE admin_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    target_type VARCHAR(50), -- 'user', 'opportunity', 'application'
    target_id UUID,
    details JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for admin logs
CREATE INDEX idx_admin_logs_admin_id ON admin_logs(admin_id);
CREATE INDEX idx_admin_logs_action ON admin_logs(action);
CREATE INDEX idx_admin_logs_created_at ON admin_logs(created_at DESC);

-- ============================================
-- VIEWS
-- ============================================

-- View: Opportunities with company details
CREATE VIEW opportunities_with_company AS
SELECT
    o.*,
    cp.company_name,
    cp.logo_url,
    cp.industry,
    cp.verified AS company_verified
FROM opportunities o
JOIN company_profiles cp ON o.company_id = cp.user_id
WHERE o.deleted_at IS NULL;

-- View: Applications with student and opportunity details
CREATE VIEW applications_with_details AS
SELECT
    a.*,
    sp.bio AS student_bio,
    sp.university,
    sp.degree,
    sp.skills,
    sp.profile_photo_url,
    sp.cv_url,
    u.first_name,
    u.last_name,
    o.title AS opportunity_title,
    cp.company_name
FROM applications a
JOIN student_profiles sp ON a.student_id = sp.user_id
JOIN users u ON a.student_id = u.id
JOIN opportunities o ON a.opportunity_id = o.id
JOIN company_profiles cp ON o.company_id = cp.user_id;

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function: Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function: Increment opportunity view count
CREATE OR REPLACE FUNCTION increment_opportunity_views(opp_id UUID)
RETURNS VOID AS $$
BEGIN
    UPDATE opportunities
    SET view_count = view_count + 1
    WHERE id = opp_id;
END;
$$ LANGUAGE plpgsql;

-- Function: Update application count on opportunity
CREATE OR REPLACE FUNCTION update_application_count()
RETURNS TRIGGER AS $$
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

-- Function: Update conversation last_message_at
CREATE OR REPLACE FUNCTION update_conversation_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE conversations
    SET last_message_at = NOW()
    WHERE id = NEW.conversation_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function: Create notification
CREATE OR REPLACE FUNCTION create_notification(
    p_user_id UUID,
    p_type VARCHAR,
    p_title VARCHAR,
    p_message TEXT,
    p_data JSONB DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    notification_id UUID;
BEGIN
    INSERT INTO notifications (user_id, type, title, message, data)
    VALUES (p_user_id, p_type, p_title, p_message, p_data)
    RETURNING id INTO notification_id;

    RETURN notification_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- TRIGGERS
-- ============================================

-- Trigger: Update updated_at on users
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger: Update updated_at on student_profiles
CREATE TRIGGER update_student_profiles_updated_at
    BEFORE UPDATE ON student_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger: Update updated_at on company_profiles
CREATE TRIGGER update_company_profiles_updated_at
    BEFORE UPDATE ON company_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger: Update updated_at on opportunities
CREATE TRIGGER update_opportunities_updated_at
    BEFORE UPDATE ON opportunities
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger: Update application_count on opportunities
CREATE TRIGGER update_opportunity_application_count
    AFTER INSERT OR DELETE ON applications
    FOR EACH ROW
    EXECUTE FUNCTION update_application_count();

-- Trigger: Update conversation timestamp on new message
CREATE TRIGGER update_conversation_on_message
    AFTER INSERT ON messages
    FOR EACH ROW
    EXECUTE FUNCTION update_conversation_timestamp();

-- Trigger: Create notification on application status change
CREATE OR REPLACE FUNCTION notify_application_status_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status != NEW.status THEN
        PERFORM create_notification(
            NEW.student_id,
            'application_status_changed',
            'Application Status Update',
            'Your application status has been updated to: ' || NEW.status,
            jsonb_build_object('application_id', NEW.id, 'opportunity_id', NEW.opportunity_id, 'new_status', NEW.status)
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER notify_on_application_status_change
    AFTER UPDATE ON applications
    FOR EACH ROW
    WHEN (OLD.status IS DISTINCT FROM NEW.status)
    EXECUTE FUNCTION notify_application_status_change();

-- Trigger: Create notification on new message
CREATE OR REPLACE FUNCTION notify_new_message()
RETURNS TRIGGER AS $$
DECLARE
    recipient_id UUID;
    sender_name TEXT;
BEGIN
    -- Determine recipient (the other person in conversation)
    SELECT CASE
        WHEN c.student_id = NEW.sender_id THEN c.company_id
        ELSE c.student_id
    END INTO recipient_id
    FROM conversations c
    WHERE c.id = NEW.conversation_id;

    -- Get sender name
    SELECT CONCAT(first_name, ' ', last_name) INTO sender_name
    FROM users
    WHERE id = NEW.sender_id;

    -- Create notification
    PERFORM create_notification(
        recipient_id,
        'new_message',
        'New Message from ' || sender_name,
        LEFT(NEW.content, 100),
        jsonb_build_object('conversation_id', NEW.conversation_id, 'message_id', NEW.id)
    );

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER notify_on_new_message
    AFTER INSERT ON messages
    FOR EACH ROW
    EXECUTE FUNCTION notify_new_message();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "Users can view their own data"
    ON users FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update their own data"
    ON users FOR UPDATE
    USING (auth.uid() = id);

-- RLS Policies for student_profiles
CREATE POLICY "Student profiles are viewable by everyone"
    ON student_profiles FOR SELECT
    USING (true);

CREATE POLICY "Students can update their own profile"
    ON student_profiles FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Students can insert their own profile"
    ON student_profiles FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- RLS Policies for company_profiles
CREATE POLICY "Company profiles are viewable by everyone"
    ON company_profiles FOR SELECT
    USING (true);

CREATE POLICY "Companies can update their own profile"
    ON company_profiles FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Companies can insert their own profile"
    ON company_profiles FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- RLS Policies for opportunities
CREATE POLICY "Opportunities are viewable by everyone"
    ON opportunities FOR SELECT
    USING (deleted_at IS NULL);

CREATE POLICY "Companies can insert their own opportunities"
    ON opportunities FOR INSERT
    WITH CHECK (auth.uid() = company_id);

CREATE POLICY "Companies can update their own opportunities"
    ON opportunities FOR UPDATE
    USING (auth.uid() = company_id);

CREATE POLICY "Companies can delete their own opportunities"
    ON opportunities FOR DELETE
    USING (auth.uid() = company_id);

-- RLS Policies for applications
CREATE POLICY "Students can view their own applications"
    ON applications FOR SELECT
    USING (auth.uid() = student_id);

CREATE POLICY "Companies can view applications to their opportunities"
    ON applications FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM opportunities
            WHERE opportunities.id = applications.opportunity_id
            AND opportunities.company_id = auth.uid()
        )
    );

CREATE POLICY "Students can create applications"
    ON applications FOR INSERT
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Companies can update applications to their opportunities"
    ON applications FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM opportunities
            WHERE opportunities.id = applications.opportunity_id
            AND opportunities.company_id = auth.uid()
        )
    );

-- RLS Policies for saved_opportunities
CREATE POLICY "Students can view their saved opportunities"
    ON saved_opportunities FOR SELECT
    USING (auth.uid() = student_id);

CREATE POLICY "Students can save opportunities"
    ON saved_opportunities FOR INSERT
    WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Students can unsave opportunities"
    ON saved_opportunities FOR DELETE
    USING (auth.uid() = student_id);

-- RLS Policies for conversations
CREATE POLICY "Users can view their own conversations"
    ON conversations FOR SELECT
    USING (auth.uid() = student_id OR auth.uid() = company_id);

CREATE POLICY "Users can create conversations they're part of"
    ON conversations FOR INSERT
    WITH CHECK (auth.uid() = student_id OR auth.uid() = company_id);

-- RLS Policies for messages
CREATE POLICY "Users can view messages in their conversations"
    ON messages FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND (conversations.student_id = auth.uid() OR conversations.company_id = auth.uid())
        )
    );

CREATE POLICY "Users can send messages in their conversations"
    ON messages FOR INSERT
    WITH CHECK (
        auth.uid() = sender_id AND
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND (conversations.student_id = auth.uid() OR conversations.company_id = auth.uid())
        )
    );

-- RLS Policies for notifications
CREATE POLICY "Users can view their own notifications"
    ON notifications FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications"
    ON notifications FOR UPDATE
    USING (auth.uid() = user_id);

-- ============================================
-- SEED DATA (for development/testing)
-- ============================================

-- Insert test users (passwords are hashed 'password123')
-- Note: In production, use proper password hashing via your API

-- Test Student
INSERT INTO users (id, email, password_hash, role, first_name, last_name, email_verified)
VALUES (
    '11111111-1111-1111-1111-111111111111',
    'student@test.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyJ8NJGKkXDW', -- 'password123'
    'student',
    'John',
    'Doe',
    true
);

INSERT INTO student_profiles (user_id, bio, university, degree, graduation_year, skills, location)
VALUES (
    '11111111-1111-1111-1111-111111111111',
    'Computer Science student passionate about web development and AI',
    'Universidad Complutense de Madrid',
    'Computer Science',
    2026,
    ARRAY['JavaScript', 'React', 'Python', 'Node.js'],
    'Madrid, Spain'
);

-- Test Company
INSERT INTO users (id, email, password_hash, role, first_name, last_name, email_verified)
VALUES (
    '22222222-2222-2222-2222-222222222222',
    'company@test.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyJ8NJGKkXDW', -- 'password123'
    'company',
    'Tech',
    'Corp',
    true
);

INSERT INTO company_profiles (user_id, company_name, industry, company_size, description, location, verified)
VALUES (
    '22222222-2222-2222-2222-222222222222',
    'TechCorp Spain',
    'Technology',
    '50-100',
    'Leading technology company specializing in web development and AI solutions',
    'Madrid, Spain',
    true
);

-- Test Opportunity
INSERT INTO opportunities (
    company_id,
    title,
    type,
    location,
    location_type,
    description,
    requirements,
    responsibilities,
    benefits,
    salary_range,
    duration,
    start_date,
    deadline,
    status
) VALUES (
    '22222222-2222-2222-2222-222222222222',
    'Software Engineering Intern',
    'internship',
    'Madrid, Spain',
    'hybrid',
    'Join our team as a software engineering intern and work on exciting projects with modern technologies.',
    ARRAY['JavaScript', 'React', 'Basic programming knowledge'],
    ARRAY['Develop new features', 'Write clean code', 'Participate in code reviews'],
    ARRAY['Flexible hours', 'Learning budget', 'Modern tech stack', 'Great team'],
    '€800-1200/month',
    '6 months',
    '2026-01-15',
    '2025-12-31 23:59:59',
    'active'
);

-- ============================================
-- PERFORMANCE NOTES
-- ============================================

-- 1. All foreign keys have indexes for join performance
-- 2. Full-text search indexes on searchable text fields
-- 3. Composite indexes for common query patterns
-- 4. Triggers auto-update denormalized counts for performance
-- 5. Views for common complex queries
-- 6. Consider partitioning analytics_events by date at scale

-- ============================================
-- BACKUP & MAINTENANCE
-- ============================================

-- Schedule regular backups (via Supabase dashboard or CLI)
-- Run VACUUM ANALYZE monthly to optimize performance
-- Monitor slow queries and add indexes as needed
-- Archive old analytics_events (>6 months) to separate table

-- ============================================
-- VERSION HISTORY
-- ============================================

-- v1.0 (2025-10-17): Initial schema
-- - Core tables for users, profiles, opportunities, applications
-- - Messaging system
-- - Notifications
-- - Analytics events
-- - Row Level Security policies
-- - Triggers and functions

-- ============================================
-- END OF SCHEMA
-- ============================================
