-- ============================================
-- SIMPLIFIED MARKETPLACE CATEGORIES
-- ============================================
-- Reduced categories with only essential subcategories
-- Mattresses moved into Furniture as subcategory

-- STEP 1: Clear existing categories
TRUNCATE marketplace_categories CASCADE;

-- STEP 2: Insert main categories (ONLY 5 MAIN CATEGORIES)
INSERT INTO marketplace_categories (id, name, name_sw, slug, icon, display_order, parent_id) VALUES
  ('cat-electronics', 'Electronics', 'Elektroniki', 'electronics', '📱', 1, NULL),
  ('cat-furniture', 'Furniture & Beds', 'Samani na Vitanda', 'furniture', '🛋️', 2, NULL),
  ('cat-books', 'Books & Stationery', 'Vitabu na Vifaa', 'books-stationery', '📚', 3, NULL),
  ('cat-clothing', 'Clothing & Fashion', 'Nguo na Mitindo', 'clothing-fashion', '👕', 4, NULL),
  ('cat-other', 'Other Items', 'Vitu Vingine', 'other', '📦', 5, NULL);

-- STEP 3: Insert subcategories (REDUCED - only essential ones)
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id) VALUES
  -- Electronics subcategories (5 - more specific)
  ('Laptops & Computers', 'Kompyuta', 'laptops-computers', '💻', 1, 'cat-electronics'),
  ('Phones & Tablets', 'Simu na Tablet', 'phones-tablets', '📱', 2, 'cat-electronics'),
  ('Calculators', 'Kikokotoo', 'calculators', '🔢', 3, 'cat-electronics'),
  ('Accessories', 'Vifaa vya Elektroniki', 'electronics-accessories', '🔌', 4, 'cat-electronics'),
  ('Other Electronics', 'Elektroniki Nyingine', 'other-electronics', '⚡', 5, 'cat-electronics'),
  
  -- Furniture & Beds subcategories (6 - includes mattresses)
  ('Tables & Desks', 'Meza na Madawati', 'tables-desks', '🪑', 1, 'cat-furniture'),
  ('Chairs & Stools', 'Viti', 'chairs-stools', '🪑', 2, 'cat-furniture'),
  ('Beds & Mattresses', 'Vitanda na Magodoro', 'beds-mattresses', '🛏️', 3, 'cat-furniture'),
  ('Wardrobes & Storage', 'Kabati', 'wardrobes-storage', '🚪', 4, 'cat-furniture'),
  ('Kitchen Items', 'Vifaa vya Jikoni', 'kitchen-items', '🍳', 5, 'cat-furniture'),
  ('Other Furniture', 'Samani Nyingine', 'other-furniture', '📦', 6, 'cat-furniture'),
  
  -- Books & Stationery subcategories (2 - calculator moved to Electronics)
  ('Textbooks', 'Vitabu vya Masomo', 'textbooks', '📖', 1, 'cat-books'),
  ('Notebooks & Pens', 'Daftari na Kalamu', 'notebooks-pens', '✏️', 2, 'cat-books'),
  
  -- Clothing & Fashion subcategories (3 only)
  ('Clothes & Shoes', 'Nguo na Viatu', 'clothes-shoes', '👔', 1, 'cat-clothing'),
  ('Bags & Accessories', 'Mifuko na Vifaa', 'bags-accessories', '🎒', 2, 'cat-clothing'),
  ('Other Fashion', 'Mitindo Mingine', 'other-fashion', '📦', 3, 'cat-clothing');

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
SELECT '✅ Simplified marketplace categories created!' AS message;
SELECT 'Main categories: 5 | Subcategories: 16 | Total: 21 categories' AS summary;
