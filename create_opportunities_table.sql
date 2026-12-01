-- ============================================
-- OPPORTUNITIES TABLE SCHEMA
-- ============================================
-- Table for storing job, scholarship, internship, and grant opportunities
-- Supports: Jobs, Scholarships, Internships, Field Opportunities, Grants

-- Drop existing table if you want to recreate (BE CAREFUL!)
-- DROP TABLE IF EXISTS opportunities CASCADE;

-- Create opportunities table
CREATE TABLE IF NOT EXISTS opportunities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Basic Information
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('job', 'scholarship', 'internship', 'field_opportunity', 'grant')),
  organization_name TEXT NOT NULL,
  organization_logo TEXT, -- URL to logo image
  
  -- Location & Remote
  location TEXT NOT NULL,
  is_remote BOOLEAN DEFAULT false,
  
  -- Compensation
  compensation_type TEXT CHECK (compensation_type IN ('paid', 'unpaid', 'stipend', 'full_scholarship', 'partial_scholarship')),
  compensation_amount TEXT,
  
  -- Deadlines & Duration
  application_deadline TEXT NOT NULL, -- Can be date or text like "Rolling"
  duration TEXT,
  
  -- Descriptions
  description TEXT NOT NULL, -- Short description for cards
  long_description TEXT, -- Full detailed description
  
  -- Requirements & Benefits (stored as JSON arrays)
  requirements JSONB DEFAULT '[]'::jsonb,
  benefits JSONB DEFAULT '[]'::jsonb,
  
  -- Application Details
  application_url TEXT NOT NULL,
  application_instructions TEXT,
  
  -- Contact & Organization
  contact_email TEXT,
  organization_website TEXT,
  
  -- Tags (stored as JSON array)
  tags JSONB DEFAULT '[]'::jsonb,
  
  -- Status & Features
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  
  -- Metrics
  views_count INTEGER DEFAULT 0,
  applications_count INTEGER DEFAULT 0,
  
  -- User who posted (optional - can be admin or user)
  posted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_opportunities_type ON opportunities(type);
CREATE INDEX IF NOT EXISTS idx_opportunities_location ON opportunities(location);
CREATE INDEX IF NOT EXISTS idx_opportunities_is_featured ON opportunities(is_featured);
CREATE INDEX IF NOT EXISTS idx_opportunities_is_active ON opportunities(is_active);
CREATE INDEX IF NOT EXISTS idx_opportunities_status ON opportunities(status);
CREATE INDEX IF NOT EXISTS idx_opportunities_created_at ON opportunities(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_opportunities_posted_by ON opportunities(posted_by);

-- Full text search index
CREATE INDEX IF NOT EXISTS idx_opportunities_search ON opportunities 
USING gin(to_tsvector('english', title || ' ' || organization_name || ' ' || description));

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_opportunities_updated_at ON opportunities;
CREATE TRIGGER update_opportunities_updated_at
  BEFORE UPDATE ON opportunities
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;

-- Policy 1: Anyone can view APPROVED and ACTIVE opportunities
CREATE POLICY "Anyone can view approved active opportunities"
  ON opportunities
  FOR SELECT
  USING (status = 'approved' AND is_active = true);

-- Policy 2: Authenticated users can view their own opportunities (any status)
CREATE POLICY "Users can view their own opportunities"
  ON opportunities
  FOR SELECT
  USING (auth.uid() = posted_by);

-- Policy 3: Authenticated users can create opportunities (will be pending)
CREATE POLICY "Authenticated users can create opportunities"
  ON opportunities
  FOR INSERT
  WITH CHECK (auth.uid() = posted_by);

-- Policy 4: Users can update their own pending opportunities
CREATE POLICY "Users can update their own pending opportunities"
  ON opportunities
  FOR UPDATE
  USING (auth.uid() = posted_by AND status = 'pending')
  WITH CHECK (auth.uid() = posted_by);

-- Policy 5: Admins can do everything (you'll need to create admin role)
-- First, let's create a function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = user_id AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Admin policy for all operations
CREATE POLICY "Admins can do everything on opportunities"
  ON opportunities
  FOR ALL
  USING (is_admin(auth.uid()))
  WITH CHECK (is_admin(auth.uid()));

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Function to increment views count
CREATE OR REPLACE FUNCTION increment_opportunity_views(opportunity_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE opportunities
  SET views_count = views_count + 1
  WHERE id = opportunity_id;
END;
$$ LANGUAGE plpgsql;

-- Function to increment applications count
CREATE OR REPLACE FUNCTION increment_opportunity_applications(opportunity_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE opportunities
  SET applications_count = applications_count + 1
  WHERE id = opportunity_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- INSERT SAMPLE DATA (Optional)
-- ============================================
-- You can add some sample opportunities here if needed
-- This is just an example structure

-- INSERT INTO opportunities (
--   title, type, organization_name, location, is_remote,
--   compensation_type, compensation_amount, application_deadline,
--   description, application_url, is_featured, is_active, status
-- ) VALUES (
--   'Sample Opportunity',
--   'job',
--   'Sample Organization',
--   'Dar es Salaam, Tanzania',
--   false,
--   'paid',
--   'TZS 1,000,000/month',
--   '2027-06-30',
--   'Sample opportunity description',
--   'https://example.com/apply',
--   false,
--   true,
--   'approved'
-- );

-- Grant permissions (adjust based on your setup)
GRANT SELECT ON opportunities TO anon;
GRANT ALL ON opportunities TO authenticated;
