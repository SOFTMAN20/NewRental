-- ============================================
-- SIMPLE STUDENT MARKETPLACE CATEGORIES
-- ============================================
-- Run this in Supabase SQL Editor to replace all categories
-- Simple, clear categories relevant for student marketplace

-- STEP 1: Clear existing categories (this will cascade and clear all listings too)
-- WARNING: This deletes all current listings!
-- If you want to keep listings, map them to new categories first

TRUNCATE marketplace_categories CASCADE;

-- STEP 2: Insert new simple categories
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order) VALUES
  -- Main student needs categories
  ('Furniture', 'Samani', 'furniture', '🛋️', 1),
  ('Beds & Mattresses', 'Vitanda na Godoro', 'beds-mattresses', '🛏️', 2),
  ('Kitchen & Cooking', 'Jiko na Vyakula', 'kitchen-cooking', '🍳', 3),
  ('Books & Stationery', 'Vitabu na Vifaa', 'books-stationery', '📚', 4),
  ('Electronics', 'Elektroniki', 'electronics', '📱', 5),
  ('Clothing & Fashion', 'Nguo na Mitindo', 'clothing-fashion', '👕', 6),
  ('Sports & Fitness', 'Michezo na Afya', 'sports-fitness', '⚽', 7),
  ('Other Items', 'Vitu Vingine', 'other', '📦', 8);

-- STEP 3: Verify the new categories
SELECT 
  name as "Category",
  name_sw as "Swahili",
  slug as "Slug",
  icon as "Icon",
  display_order as "Order"
FROM marketplace_categories
ORDER BY display_order;

-- SUCCESS MESSAGE
SELECT '✅ Marketplace categories updated! 8 simple student-focused categories created.' AS message;
SELECT '⚠️  WARNING: All previous listings were deleted. Start fresh!' AS warning;
