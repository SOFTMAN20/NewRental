-- ============================================
-- SIMPLIFIED MARKETPLACE CATEGORIES - UUID COMPATIBLE
-- ============================================
-- Simple approach using WITH clause for parent IDs

-- STEP 1: Clear existing categories
TRUNCATE marketplace_categories CASCADE;

-- STEP 2 & 3: Insert all categories in one statement using WITH
WITH main_cats AS (
  -- Insert main categories and return their IDs
  INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
  VALUES 
    ('Electronics', 'Elektroniki', 'electronics', '💻', 1, NULL),
    ('Furniture & Beds', 'Samani na Vitanda', 'furniture', '🛋️', 2, NULL),
    ('Books & Stationery', 'Vitabu na Vifaa', 'books-stationery', '📚', 3, NULL),
    ('Clothing & Fashion', 'Nguo na Mitindo', 'clothing-fashion', '👕', 4, NULL),
    ('Other Items', 'Vitu Vingine', 'other', '📦', 5, NULL)
  RETURNING id, slug
)
-- Insert subcategories using parent IDs from main_cats
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT * FROM (
  VALUES
    -- Electronics subcategories (5)
    ('Laptops & Computers', 'Kompyuta', 'laptops-computers', '💻', 1, (SELECT id FROM main_cats WHERE slug = 'electronics')),
    ('Phones & Tablets', 'Simu', 'phones-tablets', '📱', 2, (SELECT id FROM main_cats WHERE slug = 'electronics')),
    ('Calculators', 'Kikokotoo', 'calculators', '🔢', 3, (SELECT id FROM main_cats WHERE slug = 'electronics')),
    ('Accessories', 'Vifaa vya Elektroniki', 'electronics-accessories', '🔌', 4, (SELECT id FROM main_cats WHERE slug = 'electronics')),
    ('Other Electronics', 'Elektroniki Nyingine', 'other-electronics', '⚡', 5, (SELECT id FROM main_cats WHERE slug = 'electronics')),
    
    -- Furniture & Beds subcategories (6)
    ('Tables & Desks', 'Meza na Madawati', 'tables-desks', '🪑', 1, (SELECT id FROM main_cats WHERE slug = 'furniture')),
    ('Chairs & Stools', 'Viti', 'chairs-stools', '🪑', 2, (SELECT id FROM main_cats WHERE slug = 'furniture')),
    ('Beds & Mattresses', 'Vitanda na Magodoro', 'beds-mattresses', '🛏️', 3, (SELECT id FROM main_cats WHERE slug = 'furniture')),
    ('Wardrobes & Storage', 'Kabati', 'wardrobes-storage', '🚪', 4, (SELECT id FROM main_cats WHERE slug = 'furniture')),
    ('Kitchen Items', 'Vifaa vya Jikoni', 'kitchen-items', '🍳', 5, (SELECT id FROM main_cats WHERE slug = 'furniture')),
    ('Other Furniture', 'Samani Nyingine', 'other-furniture', '📦', 6, (SELECT id FROM main_cats WHERE slug = 'furniture')),
    
    -- Books & Stationery subcategories (2)
    ('Textbooks', 'Vitabu vya Masomo', 'textbooks', '📖', 1, (SELECT id FROM main_cats WHERE slug = 'books-stationery')),
    ('Notebooks & Pens', 'Daftari na Kalamu', 'notebooks-pens', '✏️', 2, (SELECT id FROM main_cats WHERE slug = 'books-stationery')),
    
    -- Clothing & Fashion subcategories (3)
    ('Clothes & Shoes', 'Nguo na Viatu', 'clothes-shoes', '👔', 1, (SELECT id FROM main_cats WHERE slug = 'clothing-fashion')),
    ('Bags & Accessories', 'Mifuko na Vifaa', 'bags-accessories', '🎒', 2, (SELECT id FROM main_cats WHERE slug = 'clothing-fashion')),
    ('Other Fashion', 'Mitindo Mingine', 'other-fashion', '📦', 3, (SELECT id FROM main_cats WHERE slug = 'clothing-fashion'))
) AS subcats(name, name_sw, slug, icon, display_order, parent_id);

-- STEP 4: Verify the structure
SELECT 
  CASE 
    WHEN c.parent_id IS NULL THEN '📁 ' || c.name
    ELSE '  └─ ' || c.name
  END as category_tree,
  c.name_sw as swahili,
  c.icon,
  c.display_order
FROM marketplace_categories c
LEFT JOIN marketplace_categories p ON c.parent_id = p.id
ORDER BY 
  COALESCE(p.display_order, c.display_order),
  c.parent_id NULLS FIRST,
  c.display_order;

-- SUCCESS MESSAGE
SELECT '✅ Categories created: 5 main + 16 subcategories = 21 total' AS result;
