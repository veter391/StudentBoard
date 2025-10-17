-- ============================================
-- StudentBoard - Supabase Correct Schema
-- Versión: 2.0 - CORREGIDA PARA SUPABASE AUTH
-- ============================================

-- IMPORTANTE: Este esquema usa auth.users de Supabase
-- NO crear tabla users personalizada

-- ============================================
-- EXTENSIONS
-- ============================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================
-- CUSTOM TYPES
-- ============================================

CREATE TYPE opportunity_type AS ENUM ('internship', 'part-time', 'entry-level');
CREATE TYPE location_type AS ENUM ('remote', 'onsite', 'hybrid');
CREATE TYPE opportunity_status AS ENUM ('draft', 'active', 'closed', 'expired');
CREATE TYPE application_status AS ENUM ('submitted', 'reviewing', 'accepted', 'rejected');

-- ============================================
-- STUDENT PROFILES TABLE
-- ============================================

CREATE TABLE student_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    bio TEXT,
    university VARCHAR(255),
    degree VARCHAR(255),
    graduation_year INTEGER,
    skills TEXT[],
    profile_photo_url TEXT,
    cv_url TEXT,
    location VARCHAR(255),
    github_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    portfolio_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT graduation_year_valid CHECK (graduation_year >= 2020 AND graduation_year <= 2040)
);

-- Indexes
CREATE INDEX idx_student_profiles_user_id ON student_profiles(user_id);
CREATE INDEX idx_student_profiles_university ON student_profiles(university);
CREATE INDEX idx_student_profiles_graduation_year ON student_profiles(graduation_year);
CREATE INDEX idx_student_profiles_skills ON student_profiles USING GIN(skills);
CREATE INDEX idx_student_profiles_location ON student_profiles(location);

-- Full-text search
CREATE INDEX idx_student_profiles_search ON student_profiles
    USING GIN(to_tsvector('english', COALESCE(bio, '') || ' ' || COALESCE(university, '') || ' ' || COALESCE(degree, '')));

-- ============================================
-- COMPANY PROFILES TABLE
-- ============================================

CREATE TABLE company_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    industry VARCHAR(100),
    company_size VARCHAR(50),
    description TEXT,
    website VARCHAR(255),
    logo_url TEXT,
    location VARCHAR(255),
    founded_year INTEGER,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT founded_year_valid CHECK (founded_year >= 1900 AND founded_year <= EXTRACT(YEAR FROM NOW()))
);

-- Indexes
CREATE INDEX idx_company_profiles_user_id ON company_profiles(user_id);
CREATE INDEX idx_company_profiles_company_name ON company_profiles(company_name);
CREATE INDEX idx_company_profiles_industry ON company_profiles(industry);
CREATE INDEX idx_company_profiles_location ON company_profiles(location);
CREATE INDEX idx_company_profiles_verified ON company_profiles(verified);

-- Full-text search
CREATE INDEX idx_company_profiles_search ON company_profiles
    USING GIN(to_tsvector('english', COALESCE(company_name, '') || ' ' || COALESCE(description, '')));

-- ============================================
-- OPPORTUNITIES TABLE
-- ============================================

CREATE TABLE opportunities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES company_profiles(user_id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    type opportunity_type NOT NULL,
    location VARCHAR(255) NOT NULL,
    location_type location_type NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT[],
    responsibilities TEXT[],
    benefits TEXT[],
    salary_range VARCHAR(100),
    duration VARCHAR(100),
    start_date DATE,
    deadline TIMESTAMPTZ,
    status opportunity_status DEFAULT 'active',
    view_count INTEGER DEFAULT 0,
    application_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,

    CONSTRAINT start_date_valid CHECK (start_date >= CURRENT_DATE OR start_date IS NULL)
);

-- Indexes
CREATE INDEX idx_opportunities_company_id ON opportunities(company_id);
CREATE INDEX idx_opportunities_type ON opportunities(type);
CREATE INDEX idx_opportunities_location ON opportunities(location);
CREATE INDEX idx_opportunities_status ON opportunities(status);
CREATE INDEX idx_opportunities_deadline ON opportunities(deadline);
CREATE INDEX idx_opportunities_created_at ON opportunities(created_at DESC);
CREATE INDEX idx_opportunities_requirements ON opportunities USING GIN(requirements);
CREATE INDEX idx_opportunities_deleted_at ON opportunities(deleted_at) WHERE deleted_at IS NULL;

-- Full-text search
CREATE INDEX idx_opportunities_search ON opportunities
    USING GIN(to_tsvector('english', COALESCE(title, '') || ' ' || COALESCE(description, '')));

-- Composite index for common queries
CREATE INDEX idx_opportunities_status_type_created ON opportunities(status, type, created_at DESC) WHERE deleted_at IS NULL;

-- ============================================
-- APPLICATIONS TABLE
-- ============================================

CREATE TABLE applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    opportunity_id UUID NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    cover_letter TEXT,
    status application_status DEFAULT 'submitted',
    company_note TEXT,
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT unique_application UNIQUE(opportunity_id, student_id)
);

-- Indexes
CREATE INDEX idx_applications_opportunity_id ON applications(opportunity_id);
CREATE INDEX idx_applications_student_id ON applications(student_id);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_applied_at ON applications(applied_at DESC);
CREATE INDEX idx_applications_student_status ON applications(student_id, status);
CREATE INDEX idx_applications_opportunity_status ON applications(opportunity_id, status);

-- ============================================
-- SAVED OPPORTUNITIES TABLE
-- ============================================

CREATE TABLE saved_opportunities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    opportunity_id UUID NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    saved_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT unique_saved_opportunity UNIQUE(student_id, opportunity_id)
);

-- Indexes
CREATE INDEX idx_saved_opportunities_student_id ON saved_opportunities(student_id);
CREATE INDEX idx_saved_opportunities_opportunity_id ON saved_opportunities(opportunity_id);
CREATE INDEX idx_saved_opportunities_saved_at ON saved_opportunities(saved_at DESC);

-- ============================================
-- CONVERSATIONS TABLE
-- ============================================

CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    company_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    opportunity_id UUID NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE,
    last_message_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT unique_conversation UNIQUE(student_id, company_id, opportunity_id)
);

-- Indexes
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
    sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT content_not_empty CHECK (LENGTH(TRIM(content)) > 0)
);

-- Indexes
CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX idx_messages_read_at ON messages(read_at) WHERE read_at IS NULL;

-- ============================================
-- NOTIFICATIONS TABLE
-- ============================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    type VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read_at ON notifications(read_at) WHERE read_at IS NULL;
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX idx_notifications_type ON notifications(type);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Update application count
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

-- Update conversation timestamp
CREATE OR REPLACE FUNCTION update_conversation_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE conversations
    SET last_message_at = NOW()
    WHERE id = NEW.conversation_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- TRIGGERS
-- ============================================

-- Update updated_at on student_profiles
CREATE TRIGGER update_student_profiles_updated_at
    BEFORE UPDATE ON student_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Update updated_at on company_profiles
CREATE TRIGGER update_company_profiles_updated_at
    BEFORE UPDATE ON company_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Update updated_at on opportunities
CREATE TRIGGER update_opportunities_updated_at
    BEFORE UPDATE ON opportunities
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Update application_count on opportunities
CREATE TRIGGER update_opportunity_application_count
    AFTER INSERT OR DELETE ON applications
    FOR EACH ROW
    EXECUTE FUNCTION update_application_count();

-- Update conversation timestamp on new message
CREATE TRIGGER update_conversation_on_message
    AFTER INSERT ON messages
    FOR EACH ROW
    EXECUTE FUNCTION update_conversation_timestamp();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS
ALTER TABLE student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- ============================================
-- RLS POLICIES - STUDENT PROFILES
-- ============================================

-- Everyone can view student profiles
CREATE POLICY "Anyone can view student profiles"
    ON student_profiles FOR SELECT
    USING (true);

-- Students can insert their own profile
CREATE POLICY "Students can create their own profile"
    ON student_profiles FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Students can update their own profile
CREATE POLICY "Students can update their own profile"
    ON student_profiles FOR UPDATE
    USING (auth.uid() = user_id);

-- Students can delete their own profile
CREATE POLICY "Students can delete their own profile"
    ON student_profiles FOR DELETE
    USING (auth.uid() = user_id);

-- ============================================
-- RLS POLICIES - COMPANY PROFILES
-- ============================================

-- Everyone can view company profiles
CREATE POLICY "Anyone can view company profiles"
    ON company_profiles FOR SELECT
    USING (true);

-- Companies can insert their own profile
CREATE POLICY "Companies can create their own profile"
    ON company_profiles FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Companies can update their own profile
CREATE POLICY "Companies can update their own profile"
    ON company_profiles FOR UPDATE
    USING (auth.uid() = user_id);

-- Companies can delete their own profile
CREATE POLICY "Companies can delete their own profile"
    ON company_profiles FOR DELETE
    USING (auth.uid() = user_id);

-- ============================================
-- RLS POLICIES - OPPORTUNITIES
-- ============================================

-- Everyone can view active opportunities
CREATE POLICY "Anyone can view active opportunities"
    ON opportunities FOR SELECT
    USING (deleted_at IS NULL AND (status = 'active' OR company_id = auth.uid()));

-- Companies can create opportunities
CREATE POLICY "Companies can create opportunities"
    ON opportunities FOR INSERT
    WITH CHECK (auth.uid() = company_id);

-- Companies can update their own opportunities
CREATE POLICY "Companies can update their own opportunities"
    ON opportunities FOR UPDATE
    USING (auth.uid() = company_id);

-- Companies can delete their own opportunities
CREATE POLICY "Companies can delete their own opportunities"
    ON opportunities FOR DELETE
    USING (auth.uid() = company_id);

-- ============================================
-- RLS POLICIES - APPLICATIONS
-- ============================================

-- Students can view their own applications
CREATE POLICY "Students can view their own applications"
    ON applications FOR SELECT
    USING (auth.uid() = student_id);

-- Companies can view applications to their opportunities
CREATE POLICY "Companies can view applications to their opportunities"
    ON applications FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM opportunities
            WHERE opportunities.id = applications.opportunity_id
            AND opportunities.company_id = auth.uid()
        )
    );

-- Students can create applications
CREATE POLICY "Students can create applications"
    ON applications FOR INSERT
    WITH CHECK (auth.uid() = student_id);

-- Students can update their own applications (cover letter)
CREATE POLICY "Students can update their own applications"
    ON applications FOR UPDATE
    USING (auth.uid() = student_id);

-- Companies can update applications to their opportunities (status, notes)
CREATE POLICY "Companies can update application status"
    ON applications FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM opportunities
            WHERE opportunities.id = applications.opportunity_id
            AND opportunities.company_id = auth.uid()
        )
    );

-- Students can delete their own applications
CREATE POLICY "Students can delete their own applications"
    ON applications FOR DELETE
    USING (auth.uid() = student_id);

-- ============================================
-- RLS POLICIES - SAVED OPPORTUNITIES
-- ============================================

-- Students can view their saved opportunities
CREATE POLICY "Students can view their saved opportunities"
    ON saved_opportunities FOR SELECT
    USING (auth.uid() = student_id);

-- Students can save opportunities
CREATE POLICY "Students can save opportunities"
    ON saved_opportunities FOR INSERT
    WITH CHECK (auth.uid() = student_id);

-- Students can unsave opportunities
CREATE POLICY "Students can delete saved opportunities"
    ON saved_opportunities FOR DELETE
    USING (auth.uid() = student_id);

-- ============================================
-- RLS POLICIES - CONVERSATIONS
-- ============================================

-- Users can view their own conversations
CREATE POLICY "Users can view their own conversations"
    ON conversations FOR SELECT
    USING (auth.uid() = student_id OR auth.uid() = company_id);

-- Users can create conversations they're part of
CREATE POLICY "Users can create conversations"
    ON conversations FOR INSERT
    WITH CHECK (auth.uid() = student_id OR auth.uid() = company_id);

-- Users can update their own conversations
CREATE POLICY "Users can update their own conversations"
    ON conversations FOR UPDATE
    USING (auth.uid() = student_id OR auth.uid() = company_id);

-- ============================================
-- RLS POLICIES - MESSAGES
-- ============================================

-- Users can view messages in their conversations
CREATE POLICY "Users can view messages in their conversations"
    ON messages FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND (conversations.student_id = auth.uid() OR conversations.company_id = auth.uid())
        )
    );

-- Users can send messages in their conversations
CREATE POLICY "Users can send messages"
    ON messages FOR INSERT
    WITH CHECK (
        auth.uid() = sender_id AND
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND (conversations.student_id = auth.uid() OR conversations.company_id = auth.uid())
        )
    );

-- Users can update their own messages (mark as read)
CREATE POLICY "Users can update messages"
    ON messages FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND (conversations.student_id = auth.uid() OR conversations.company_id = auth.uid())
        )
    );

-- ============================================
-- RLS POLICIES - NOTIFICATIONS
-- ============================================

-- Users can view their own notifications
CREATE POLICY "Users can view their own notifications"
    ON notifications FOR SELECT
    USING (auth.uid() = user_id);

-- System can create notifications for any user
CREATE POLICY "Service role can create notifications"
    ON notifications FOR INSERT
    WITH CHECK (true);

-- Users can update their own notifications (mark as read)
CREATE POLICY "Users can update their own notifications"
    ON notifications FOR UPDATE
    USING (auth.uid() = user_id);

-- Users can delete their own notifications
CREATE POLICY "Users can delete their own notifications"
    ON notifications FOR DELETE
    USING (auth.uid() = user_id);

-- ============================================
-- FINAL NOTES
-- ============================================

-- IMPORTANTE:
-- 1. Este esquema usa auth.users de Supabase (NO crear tabla users custom)
-- 2. Los usuarios se registran con Supabase Auth
-- 3. El rol se guarda en auth.users.raw_user_meta_data.role
-- 4. Todas las políticas RLS usan auth.uid() que funciona con Supabase Auth
-- 5. Los perfiles (student/company) se crean después del registro

-- Para aplicar este esquema:
-- 1. Ve al SQL Editor en Supabase Dashboard
-- 2. Copia y pega este script COMPLETO
-- 3. Ejecuta el script
-- 4. Verifica que no haya errores
