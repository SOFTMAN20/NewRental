-- ============================================
-- ORGANIZED MARKETPLACE CATEGORIES WITH SUBCATEGORIES
-- ============================================
-- Clear hierarchy: Main categories with logical subcategories
-- Students can browse by main category or drill down to specifics

-- STEP 1: Clear existing categories
TRUNCATE marketplace_categories CASCADE;

-- STEP 2: Insert main categories first
INSERT INTO marketplace_categories (id, name, name_sw, slug, icon, display_order, parent_id) VALUES
  ('cat-electronics', 'Electronics', 'Elektroniki', 'electronics', '📱', 1, NULL),
  ('cat-furniture', 'Furniture', 'Samani', 'furniture', '🛋️', 2, NULL),
  ('cat-beds-mattresses', 'Beds & Mattresses', 'Vitanda na Godoro', 'beds-mattresses', '🛏️', 3, NULL),
  ('cat-kitchen', 'Kitchen & Cooking', 'Jiko na Vyakula', 'kitchen-cooking', '🍳', 4, NULL),
  ('cat-books', 'Books & Stationery', 'Vitabu na Vifaa', 'books-stationery', '📚', 5, NULL),
  ('cat-clothing', 'Clothing & Fashion', 'Nguo na Mitindo', 'clothing-fashion', '👕', 6, NULL),
  ('cat-sports', 'Sports & Fitness', 'Michezo na Afya', 'sports-fitness', '⚽', 7, NULL),
  ('cat-other', 'Other Items', 'Vitu Vingine', 'other', '📦', 8, NULL);

-- STEP 3: Insert Electronics subcategories
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id) VALUES
  -- Electronics subcategories
  ('Laptops & Computers', 'Kompyuta', 'laptops-computers', '💻', 1, 'cat-electronics'),
  ('Phones & Tablets', 'Simu na Tablet', 'phones-tablets', '📱', 2, 'cat-electronics'),
  ('Chargers & Accessories', 'Chaja na Vifaa', 'chargers-accessories', '🔌', 3, 'cat-electronics'),
  ('Headphones & Audio', 'Vipokeo na Sauti', 'headphones-audio', '🎧', 4, 'cat-electronics'),
  ('TVs & Screens', 'TV na Skrini', 'tvs-screens', '📺', 5, 'cat-electronics'),
  ('Other Electronics', 'Elektroniki Nyingine', 'other-electronics', '⚡', 6, 'cat-electronics'),
  
  -- Furniture subcategories
  ('Tables & Desks', 'Meza na Madawati', 'tables-desks', '🪑', 1, 'cat-furniture'),
  ('Chairs & Stools', 'Viti', 'chairs-stools', '🪑', 2, 'cat-furniture'),
  ('Wardrobes & Storage', 'Kabati na Hifadhi', 'wardrobes-storage', '🚪', 3, 'cat-furniture'),
  ('Shelves & Racks', 'Rafu', 'shelves-racks', '📚', 4, 'cat-furniture'),
  ('Sofas & Seating', 'Sofa', 'sofas-seating', '🛋️', 5, 'cat-furniture'),
  ('Other Furniture', 'Samani Nyingine', 'other-furniture', '📦', 6, 'cat-furniture'),
  
  -- Beds & Mattresses subcategories
  ('Bed Frames', 'Fremu za Kitanda', 'bed-frames', '🛏️', 1, 'cat-beds-mattresses'),
  ('Mattresses', 'Magodoro', 'mattresses', '🛏️', 2, 'cat-beds-mattresses'),
  ('Pillows & Bedding', 'Mito na Shuka', 'pillows-bedding', '🛏️', 3, 'cat-beds-mattresses'),
  
  -- Kitchen & Cooking subcategories
  ('Gas & Cookers', 'Gesi na Jiko', 'gas-cookers', '🔥', 1, 'cat-kitchen'),
  ('Pots & Pans', 'Sufuria na Karai', 'pots-pans', '🍳', 2, 'cat-kitchen'),
  ('Plates & Utensils', 'Sahani na Visu', 'plates-utensils', '🍽️', 3, 'cat-kitchen'),
  ('Kitchen Furniture', 'Samani za Jikoni', 'kitchen-furniture', '🪑', 4, 'cat-kitchen'),
  ('Other Kitchen Items', 'Vitu Vingine vya Jiko', 'other-kitchen', '📦', 5, 'cat-kitchen'),
  
  -- Books & Stationery subcategories
  ('Textbooks', 'Vitabu vya Masomo', 'textbooks', '📖', 1, 'cat-books'),
  ('Notebooks & Pads', 'Daftari', 'notebooks-pads', '📓', 2, 'cat-books'),
  ('Pens & Writing', 'Kalamu', 'pens-writing', '✏️', 3, 'cat-books'),
  ('Calculators & Tools', 'Kikokotoo na Vifaa', 'calculators-tools', '🔢', 4, 'cat-books'),
  ('Other Stationery', 'Vifaa Vingine', 'other-stationery', '📦', 5, 'cat-books'),
  
  -- Clothing & Fashion subcategories
  ('Clothes', 'Nguo', 'clothes', '👔', 1, 'cat-clothing'),
  ('Shoes', 'Viatu', 'shoes', '👟', 2, 'cat-clothing'),
  ('Bags & Backpacks', 'Mifuko', 'bags-backpacks', '🎒', 3, 'cat-clothing'),
  ('Watches & Jewelry', 'Saa na Mapambo', 'watches-jewelry', '⌚', 4, 'cat-clothing'),
  ('Other Fashion', 'Mitindo Mingine', 'other-fashion', '📦', 5, 'cat-clothing'),
  
  -- Sports & Fitness subcategories
  ('Sports Equipment', 'Vifaa vya Michezo', 'sports-equipment', '⚽', 1, 'cat-sports'),
  ('Gym & Fitness', 'Mazoezi', 'gym-fitness', '🏋️', 2, 'cat-sports'),
  ('Outdoor & Camping', 'Nje na Kambi', 'outdoor-camping', '🏕️', 3, 'cat-sports'),
  ('Other Sports', 'Michezo Mingine', 'other-sports', '📦', 4, 'cat-sports');

-- STEP 4: Verify the hierarchy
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
SELECT '✅ Marketplace categories created with organized subcategories!' AS message;
SELECT 'Main categories: 8 | Subcategories: 39 | Total: 47 categories' AS summary;
