# 🎯 Opportunity Posting Feature - Setup Guide

## Overview
This feature allows users to post opportunities (jobs, scholarships, internships, grants) to the database with admin approval workflow.

---

## 📋 Setup Steps

### 1. **Create Database Table**

Run the SQL script to create the opportunities table in Supabase:

```bash
# File: create_opportunities_table.sql
```

**To execute:**
1. Open Supabase Dashboard → SQL Editor
2. Copy contents of `create_opportunities_table.sql`
3. Click "Run"

This creates:
- ✅ `opportunities` table with all fields
- ✅ Indexes for performance
- ✅ RLS (Row Level Security) policies
- ✅ Helper functions
- ✅ Triggers for auto-updating timestamps

---

### 2. **Update Profiles Table** (if not already done)

Make sure your `profiles` table has a `role` column for admin detection:

```sql
-- Add role column if it doesn't exist
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'user' 
CHECK (role IN ('user', 'admin', 'landlord'));

-- Make yourself admin (replace with your user ID)
UPDATE profiles 
SET role = 'admin' 
WHERE id = 'YOUR_USER_ID_HERE';
```

**To get your user ID:**
```sql
SELECT id, email, role FROM profiles;
```

---

### 3. **Test the Feature**

#### A. **Post New Opportunity**
1. Navigate to: `http://localhost:8080/add-opportunity`
2. Fill in the form
3. Click "Submit Opportunity"
4. Should see success message: "Your opportunity has been submitted for review"

#### B. **Check Database**
```sql
-- View all opportunities
SELECT id, title, organization_name, status, created_at 
FROM opportunities 
ORDER BY created_at DESC;

-- Approve an opportunity (as admin)
UPDATE opportunities 
SET status = 'approved' 
WHERE id = 'OPPORTUNITY_ID_HERE';
```

#### C. **View Approved Opportunities**
- Navigate to: `http://localhost:8080/opportunities`
- Should see approved opportunities only

---

## 🔐 Security (RLS Policies)

The table has these security policies:

1. **Public View**: Anyone can see `approved` and `active` opportunities
2. **User View Own**: Users can see their own opportunities (any status)
3. **User Create**: Authenticated users can create opportunities (status: `pending`)
4. **User Update**: Users can update their own `pending` opportunities
5. **Admin All Access**: Admins can do everything

---

## 📊 Database Schema

```typescript
interface Opportunity {
  id: string;
  title: string;
  type: 'job' | 'scholarship' | 'internship' | 'field_opportunity' | 'grant';
  organization_name: string;
  organization_logo?: string;
  location: string;
  is_remote: boolean;
  compensation_type?: string;
  compensation_amount?: string;
  application_deadline: string;
  duration?: string;
  description: string;
  long_description?: string;
  requirements: string[];
  benefits: string[];
  application_url: string;
  application_instructions?: string;
  contact_email?: string;
  organization_website?: string;
  tags: string[];
  is_featured: boolean;
  is_active: boolean;
  status: 'pending' | 'approved' | 'rejected';
  views_count: number;
  applications_count: number;
  posted_by?: string;
  created_at: string;
  updated_at: string;
}
```

---

## 🎨 UI Components

### Pages Created:
1. **`AddOpportunity.tsx`** - Form to post new opportunity
2. Route added to App.tsx: `/add-opportunity`

### Features:
- ✅ Full form validation
- ✅ Dynamic arrays (requirements, benefits, tags)
- ✅ Type selection (job, scholarship, etc.)
- ✅ Remote toggle
- ✅ Character counters
- ✅ Loading states
- ✅ Success/error toasts
- ✅ Redirect after submission

---

## 🔧 Admin Management (TODO - Next Steps)

### Option 1: Admin Dashboard Page
Create `/admin/opportunities` page to:
- View all pending opportunities
- Approve/reject opportunities
- Edit opportunities
- Toggle featured status
- View analytics

### Option 2: Quick SQL Management
For now, manage via SQL:

```sql
-- View pending opportunities
SELECT id, title, organization_name, posted_by, created_at 
FROM opportunities 
WHERE status = 'pending' 
ORDER BY created_at DESC;

-- Approve opportunity
UPDATE opportunities 
SET status = 'approved', is_featured = true 
WHERE id = 'OPPORTUNITY_ID';

-- Reject opportunity
UPDATE opportunities 
SET status = 'rejected' 
WHERE id = 'OPPORTUNITY_ID';

-- Feature an opportunity
UPDATE opportunities 
SET is_featured = true 
WHERE id = 'OPPORTUNITY_ID';

-- Deactivate opportunity
UPDATE opportunities 
SET is_active = false 
WHERE id = 'OPPORTUNITY_ID';
```

---

## 📱 Next Steps & Enhancements

### Phase 2 - Admin Dashboard
```typescript
// Features to add:
- Admin page: /admin/opportunities
- Pending opportunities list
- Quick approve/reject buttons
- Edit functionality
- Analytics dashboard
- Bulk actions
```

### Phase 3 - User Dashboard
```typescript
// Features to add:
- User dashboard: /dashboard/my-opportunities
- View own posted opportunities
- Edit pending opportunities
- View analytics (views, applications)
- Resubmit rejected opportunities
```

### Phase 4 - Advanced Features
```typescript
// Future enhancements:
- Email notifications (new opportunity, status change)
- Search and filters
- Categories/tags management
- Expiry automation (auto-deactivate past deadline)
- Application tracking
- Analytics and reporting
- Image upload for logos
- Rich text editor for descriptions
```

---

## 🐛 Troubleshooting

### Issue: "Missing VITE_SUPABASE_URL environment variable"
**Fix:** Ensure `.env.local` exists with:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Issue: "new row violates row-level security policy"
**Fix:** Check RLS policies:
```sql
-- Disable RLS temporarily for testing (NOT for production!)
ALTER TABLE opportunities DISABLE ROW LEVEL SECURITY;

-- Re-enable after fixing
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
```

### Issue: "Permission denied for table opportunities"
**Fix:** Grant permissions:
```sql
GRANT SELECT ON opportunities TO anon;
GRANT ALL ON opportunities TO authenticated;
```

### Issue: User not recognized as admin
**Fix:** Update profiles table:
```sql
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'your@email.com';
```

---

## 🎉 Testing Checklist

- [ ] Database table created successfully
- [ ] RLS policies working
- [ ] Can access /add-opportunity page
- [ ] Can submit opportunity form
- [ ] Opportunity appears in database with status='pending'
- [ ] Admin can approve opportunities
- [ ] Approved opportunities visible on /opportunities page
- [ ] User can view their own opportunities
- [ ] Form validation working
- [ ] Success/error toasts showing

---

## 📚 Resources

- **Supabase RLS**: https://supabase.com/docs/guides/auth/row-level-security
- **React Hook Form**: https://react-hook-form.com/
- **Shadcn UI**: https://ui.shadcn.com/

---

## 🤝 Support

If you encounter issues:
1. Check browser console for errors
2. Check Supabase logs
3. Verify environment variables
4. Test SQL queries directly in Supabase

---

**Status:** ✅ Core feature complete, ready for admin dashboard enhancement
