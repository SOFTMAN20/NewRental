-- ============================================
-- SIMPLIFIED MARKETPLACE CATEGORIES (UUID FIXED)
-- ============================================
-- Uses gen_random_uuid() instead of custom IDs

-- STEP 1: Clear existing categories
TRUNCATE marketplace_categories CASCADE;

-- STEP 2: Insert main categories (5) with auto-generated UUIDs
-- Save main category IDs in a temp table for reference
CREATE TEMP TABLE temp_main_categories (
  temp_id TEXT,
  real_id UUID
);

-- Insert Electronics
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
VALUES ('Electronics', 'Elektroniki', 'electronics', '📱', 1, NULL)
RETURNING id INTO temp_main_categories (real_id);
INSERT INTO temp_main_categories (temp_id, real_id) 
SELECT 'electronics', id FROM marketplace_categories WHERE slug = 'electronics';

-- Insert Furniture & Beds
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
VALUES ('Furniture & Beds', 'Samani na Vitanda', 'furniture', '🛋️', 2, NULL);
INSERT INTO temp_main_categories (temp_id, real_id) 
SELECT 'furniture', id FROM marketplace_categories WHERE slug = 'furniture';

-- Insert Books & Stationery
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
VALUES ('Books & Stationery', 'Vitabu na Vifaa', 'books-stationery', '📚', 3, NULL);
INSERT INTO temp_main_categories (temp_id, real_id) 
SELECT 'books', id FROM marketplace_categories WHERE slug = 'books-stationery';

-- Insert Clothing & Fashion
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
VALUES ('Clothing & Fashion', 'Nguo na Mitindo', 'clothing-fashion', '👕', 4, NULL);
INSERT INTO temp_main_categories (temp_id, real_id) 
SELECT 'clothing', id FROM marketplace_categories WHERE slug = 'clothing-fashion';

-- Insert Other Items
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
VALUES ('Other Items', 'Vitu Vingine', 'other', '📦', 5, NULL);
INSERT INTO temp_main_categories (temp_id, real_id) 
SELECT 'other', id FROM marketplace_categories WHERE slug = 'other';

-- STEP 3: Insert subcategories using parent IDs from temp table
-- Electronics subcategories (5)
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Laptops & Computers', 'Kompyuta', 'laptops-computers', '💻', 1, real_id 
FROM temp_main_categories WHERE temp_id = 'electronics';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Phones & Tablets', 'Simu na Tablet', 'phones-tablets', '📱', 2, real_id 
FROM temp_main_categories WHERE temp_id = 'electronics';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Calculators', 'Kikokotoo', 'calculators', '🔢', 3, real_id 
FROM temp_main_categories WHERE temp_id = 'electronics';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Accessories', 'Vifaa vya Elektroniki', 'electronics-accessories', '🔌', 4, real_id 
FROM temp_main_categories WHERE temp_id = 'electronics';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Other Electronics', 'Elektroniki Nyingine', 'other-electronics', '⚡', 5, real_id 
FROM temp_main_categories WHERE temp_id = 'electronics';

-- Furniture & Beds subcategories (6)
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Tables & Desks', 'Meza na Madawati', 'tables-desks', '🪑', 1, real_id 
FROM temp_main_categories WHERE temp_id = 'furniture';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Chairs & Stools', 'Viti', 'chairs-stools', '🪑', 2, real_id 
FROM temp_main_categories WHERE temp_id = 'furniture';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Beds & Mattresses', 'Vitanda na Magodoro', 'beds-mattresses', '🛏️', 3, real_id 
FROM temp_main_categories WHERE temp_id = 'furniture';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Wardrobes & Storage', 'Kabati', 'wardrobes-storage', '🚪', 4, real_id 
FROM temp_main_categories WHERE temp_id = 'furniture';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Kitchen Items', 'Vifaa vya Jikoni', 'kitchen-items', '🍳', 5, real_id 
FROM temp_main_categories WHERE temp_id = 'furniture';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Other Furniture', 'Samani Nyingine', 'other-furniture', '📦', 6, real_id 
FROM temp_main_categories WHERE temp_id = 'furniture';

-- Books & Stationery subcategories (2)
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Textbooks', 'Vitabu vya Masomo', 'textbooks', '📖', 1, real_id 
FROM temp_main_categories WHERE temp_id = 'books';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Notebooks & Pens', 'Daftari na Kalamu', 'notebooks-pens', '✏️', 2, real_id 
FROM temp_main_categories WHERE temp_id = 'books';

-- Clothing & Fashion subcategories (3)
INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Clothes & Shoes', 'Nguo na Viatu', 'clothes-shoes', '👔', 1, real_id 
FROM temp_main_categories WHERE temp_id = 'clothing';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Bags & Accessories', 'Mifuko na Vifaa', 'bags-accessories', '🎒', 2, real_id 
FROM temp_main_categories WHERE temp_id = 'clothing';

INSERT INTO marketplace_categories (name, name_sw, slug, icon, display_order, parent_id)
SELECT 'Other Fashion', 'Mitindo Mingine', 'other-fashion', '📦', 3, real_id 
FROM temp_main_categories WHERE temp_id = 'clothing';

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

-- Clean up temp table
DROP TABLE IF EXISTS temp_main_categories;

-- SUCCESS MESSAGE
SELECT '✅ Categories created: 5 main + 16 subcategories = 21 total' AS result;
