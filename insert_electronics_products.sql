-- Insert 10 Electronics Products (Laptops, Computers, Calculators)
-- Category IDs:
-- Laptops & Computers: a514cfa4-2894-4f49-81bc-1efeecc60c2a
-- Calculators: 6c72a8f2-2ac2-420f-b51e-b50bad7bcab3

-- Note: Replace 'YOUR_USER_ID_HERE' with actual user ID from profiles table

-- Get a valid user ID first
DO $$ 
DECLARE
  seller_user_id UUID;
BEGIN
  -- Get first user from profiles table
  SELECT id INTO seller_user_id FROM profiles LIMIT 1;
  
  IF seller_user_id IS NULL THEN
    RAISE NOTICE 'No user found in profiles table. Please create a user first.';
  ELSE
    -- Insert 10 products
    INSERT INTO marketplace_listings (
      seller_id,
      category_id,
      title,
      description,
      price,
      currency,
      condition,
      images,
      location,
      status,
      is_negotiable,
      views_count
    ) VALUES
    -- 1. HP Laptop
    (
      seller_user_id,
      'a514cfa4-2894-4f49-81bc-1efeecc60c2a',
      'HP ProBook 450 G8 - Core i5, 8GB RAM, 256GB SSD',
      'Excellent condition HP ProBook laptop perfect for students. 

Specifications:
• Processor: Intel Core i5 11th Gen
• RAM: 8GB DDR4
• Storage: 256GB SSD (very fast)
• Display: 15.6" Full HD
• Battery: 4-5 hours backup
• OS: Windows 11 Pro

Comes with original charger. Great for programming, assignments, research, and entertainment. Very well maintained, no scratches or dents.',
      850000,
      'TZS',
      'good',
      ARRAY['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800'],
      'UDSM, Dar es Salaam',
      'active',
      true,
      45
    ),
    
    -- 2. Dell Laptop
    (
      seller_user_id,
      'a514cfa4-2894-4f49-81bc-1efeecc60c2a',
      'Dell Latitude 5410 - Core i7, 16GB RAM, 512GB SSD',
      'Premium Dell Latitude business laptop in like-new condition. Perfect for engineering students and heavy multitasking.

Specifications:
• Processor: Intel Core i7 10th Gen
• RAM: 16GB DDR4 (upgradeable)
• Storage: 512GB NVMe SSD
• Display: 14" Full HD Anti-glare
• Graphics: Intel UHD Graphics
• Battery: 6-8 hours
• OS: Windows 11 Pro

Includes original Dell charger and laptop bag. Can run AutoCAD, MATLAB, SolidWorks smoothly.',
      1200000,
      'TZS',
      'like_new',
      ARRAY['https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800'],
      'MUST, Mbeya',
      'active',
      true,
      67
    ),
    
    -- 3. Lenovo ThinkPad
    (
      seller_user_id,
      'a514cfa4-2894-4f49-81bc-1efeecc60c2a',
      'Lenovo ThinkPad E15 - Core i3, 8GB RAM, 500GB HDD',
      'Affordable Lenovo ThinkPad for everyday student use. Reliable and durable.

Specifications:
• Processor: Intel Core i3 10th Gen
• RAM: 8GB DDR4
• Storage: 500GB HDD
• Display: 15.6" HD
• Battery: 3-4 hours
• OS: Windows 10 Pro

Good condition with minor wear. Perfect for note-taking, browsing, documents, and light programming. Original charger included.',
      550000,
      'TZS',
      'good',
      ARRAY['https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800'],
      'UDOM, Dodoma',
      'active',
      true,
      89
    ),
    
    -- 4. MacBook Air
    (
      seller_user_id,
      'a514cfa4-2894-4f49-81bc-1efeecc60c2a',
      'MacBook Air 2019 - Core i5, 8GB RAM, 256GB SSD',
      'Beautiful Apple MacBook Air in excellent condition. Super lightweight and perfect for design students.

Specifications:
• Processor: Intel Core i5 8th Gen
• RAM: 8GB
• Storage: 256GB SSD
• Display: 13.3" Retina Display
• Battery: 8-10 hours (excellent)
• OS: macOS Ventura

Comes with original MagSafe charger. Perfect for video editing, graphic design, music production. Battery health: 87%.',
      1800000,
      'TZS',
      'like_new',
      ARRAY['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800'],
      'UDSM, Dar es Salaam',
      'active',
      false,
      134
    ),
    
    -- 5. Acer Aspire
    (
      seller_user_id,
      'a514cfa4-2894-4f49-81bc-1efeecc60c2a',
      'Acer Aspire 5 - Ryzen 5, 12GB RAM, 512GB SSD',
      'Powerful Acer laptop with AMD Ryzen processor. Great value for money!

Specifications:
• Processor: AMD Ryzen 5 5500U
• RAM: 12GB DDR4
• Storage: 512GB NVMe SSD
• Display: 15.6" Full HD IPS
• Graphics: AMD Radeon Graphics
• Battery: 5-6 hours
• OS: Windows 11 Home

Excellent for programming, gaming (light), and multimedia. Backlit keyboard. Comes with charger and mouse.',
      950000,
      'TZS',
      'good',
      ARRAY['https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800'],
      'NM-AIST, Arusha',
      'active',
      true,
      56
    ),
    
    -- 6. Casio Scientific Calculator
    (
      seller_user_id,
      '6c72a8f2-2ac2-420f-b51e-b50bad7bcab3',
      'Casio fx-991EX Scientific Calculator - Classwiz',
      'Brand new Casio fx-991EX scientific calculator, still in sealed box. Perfect for engineering and science students.

Features:
• 552 functions
• Natural textbook display
• Spreadsheet calculations
• QR code for solutions
• Solar + battery powered
• Approved for exams (NECTA, TCU)

Never used, bought extra by mistake. Original price 95,000 TZS. Comes with manual and protective case.',
      80000,
      'TZS',
      'new',
      ARRAY['https://images.unsplash.com/photo-1611341213706-b21a89912c23?w=800'],
      'UDSM, Dar es Salaam',
      'active',
      true,
      23
    ),
    
    -- 7. HP Desktop Computer
    (
      seller_user_id,
      'a514cfa4-2894-4f49-81bc-1efeecc60c2a',
      'HP Desktop Computer - Core i5, 16GB RAM, 1TB HDD + Monitor',
      'Complete desktop setup with monitor, keyboard, and mouse. Great for hostel room!

Computer Specs:
• Processor: Intel Core i5 7th Gen
• RAM: 16GB DDR4
• Storage: 1TB HDD
• Graphics: Intel HD Graphics 630
• Ports: USB 3.0, HDMI, DisplayPort

Monitor: 22" HP Full HD LED Display

Includes HP keyboard and optical mouse. Perfect for programming, research, and entertainment. Very stable for long hours of work.',
      680000,
      'TZS',
      'good',
      ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
      'MUST, Mbeya',
      'active',
      true,
      78
    ),
    
    -- 8. Casio fx-82ES Calculator
    (
      seller_user_id,
      '6c72a8f2-2ac2-420f-b51e-b50bad7bcab3',
      'Casio fx-82ES PLUS Scientific Calculator',
      'Well-maintained Casio fx-82ES scientific calculator. Popular model for engineering students.

Features:
• 252 functions
• Natural textbook display
• Fraction calculations
• Statistics & probability
• Battery powered (included)
• Exam approved

Used for 1 semester only. Perfect working condition. Comes with protective cover. Great for Engineering Math, Physics, Chemistry calculations.',
      25000,
      'TZS',
      'like_new',
      ARRAY['https://images.unsplash.com/photo-1611341213706-b21a89912c23?w=800'],
      'SUA, Morogoro',
      'active',
      true,
      34
    ),
    
    -- 9. ASUS Laptop
    (
      seller_user_id,
      'a514cfa4-2894-4f49-81bc-1efeecc60c2a',
      'ASUS VivoBook 15 - Core i5, 8GB RAM, 1TB HDD + 128GB SSD',
      'Stylish ASUS VivoBook with dual storage (HDD + SSD combo). Fast and spacious!

Specifications:
• Processor: Intel Core i5 8th Gen
• RAM: 8GB DDR4
• Storage: 1TB HDD + 128GB SSD
• Display: 15.6" Full HD NanoEdge
• Graphics: NVIDIA MX110 2GB
• Battery: 4-5 hours
• OS: Windows 10

Silver color, fingerprint sensor, backlit keyboard. Great for students who need both speed (SSD) and storage (HDD). Light gaming capable. Includes charger.',
      750000,
      'TZS',
      'good',
      ARRAY['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800'],
      'UDSM, Dar es Salaam',
      'active',
      true,
      92
    ),
    
    -- 10. HP Scientific Calculator
    (
      seller_user_id,
      '6c72a8f2-2ac2-420f-b51e-b50bad7bcab3',
      'HP 35s Scientific Calculator - RPN Mode',
      'Professional HP 35s scientific calculator with RPN (Reverse Polish Notation) mode. Perfect for advanced engineering students.

Features:
• 100+ functions
• RPN & Algebraic mode
• 2-line display
• Programmable (800 steps)
• Equation solver
• Integration & differentiation
• Exam approved

Excellent condition, barely used. Bought for advanced math but switching majors. Includes user manual and protective case. Original price 120,000 TZS.',
      85000,
      'TZS',
      'like_new',
      ARRAY['https://images.unsplash.com/photo-1611341213706-b21a89912c23?w=800'],
      'NM-AIST, Arusha',
      'active',
      true,
      18
    );
    
    RAISE NOTICE '10 electronics products inserted successfully!';
  END IF;
END $$;
