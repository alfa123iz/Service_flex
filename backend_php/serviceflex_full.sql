-- ServiceFlex Full MySQL import file
-- Full schema with masters, services, orders/bookings, technicians, reviews and seed data

DROP DATABASE IF EXISTS serviceflex;
CREATE DATABASE serviceflex CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE serviceflex;

-- USERS
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(128) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(32),
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- CATEGORIES (master)
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(128) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- SERVICES (master)
CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(64) NOT NULL UNIQUE,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  duration VARCHAR(64),
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- SERVICE <-> CATEGORY mapping
CREATE TABLE service_categories (
  service_id INT NOT NULL,
  category_id INT NOT NULL,
  PRIMARY KEY (service_id, category_id),
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- TECHNICIANS
CREATE TABLE technicians (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(32),
  rating DECIMAL(3,2) DEFAULT 0,
  reviews INT DEFAULT 0,
  skills TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- BOOKINGS / ORDERS
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  service_id INT NOT NULL,
  technician_id INT DEFAULT NULL,
  name VARCHAR(128) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  address TEXT NOT NULL,
  date DATE NOT NULL,
  time_slot VARCHAR(64),
  amount DECIMAL(10,2) NOT NULL DEFAULT 0,
  status ENUM('pending','confirmed','completed','cancelled','rescheduled') NOT NULL DEFAULT 'pending',
  payment_status ENUM('pending','paid','refunded') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE RESTRICT,
  FOREIGN KEY (technician_id) REFERENCES technicians(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- PAYMENTS / ORDERS table (optional separate record)
CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  method VARCHAR(64),
  transaction_id VARCHAR(128),
  status ENUM('pending','success','failed','refunded') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- REVIEWS
CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  rating TINYINT NOT NULL,
  comment TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- SIMPLE LOOKUP: SETTINGS (optional)
CREATE TABLE settings (
  `key` VARCHAR(128) PRIMARY KEY,
  `value` TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- =====================
-- Seed master data
-- =====================

-- Categories
INSERT INTO categories (slug, name, description) VALUES
('cleaning', 'Cleaning & Pest Control', 'Home and commercial cleaning, pest control services'),
('ac-repair', 'AC & Appliance Repair', 'AC maintenance, gas refill, installation and other appliance repairs'),
('salon', 'Beauty & Salon', 'Salon and wellness services at home'),
('plumbing', 'Plumbing', 'Plumbing repairs, installations and maintenance'),
('carpentry', 'Carpentry', 'Carpentry and furniture repair'),
('laundry', 'Laundry', 'Wash and fold services'),
('pest-control', 'Pest Control', 'Professional pest management'),
('painting', 'Painting', 'Interior and exterior painting'),
('electrician', 'Electrician', 'Electrical repairs and installations');

-- Services (explicit IDs will be auto-assigned)
INSERT INTO services (code, name, description, duration, price) VALUES
('SRV_CLEAN_HOME', 'Home Deep Cleaning', 'Deep cleaning for 2BHK/3BHK homes', '4-6 hrs', 2799.00),
('SRV_CLEAN_KITCHEN','Kitchen Cleaning', 'Thorough kitchen cleaning and degreasing', '2-3 hrs', 1499.00),
('SRV_AC_SERVICE','AC Service & Repair', 'AC checkup, filter cleaning and minor repairs', '1-2 hrs', 1499.00),
('SRV_AC_GAS','AC Gas Refill', 'AC gas refill and leak check', '1-2 hrs', 2499.00),
('SRV_PLUMB_REPAIR','Plumbing Repair', 'Leak fixing, pipe repair, tap replacement', '1-2 hrs', 999.00),
('SRV_CARPENTRY','Carpentry Service', 'Furniture repair and small carpentry jobs', '2-3 hrs', 1299.00),
('SRV_SALON_HOME','Salon At Home', 'Basic salon services at home', '1-2 hrs', 799.00),
('SRV_LAUNDRY','Wash & Fold', 'Standard laundry wash and fold per kg', '1-2 days', 59.00),
('SRV_PEST_SINGLE','Pest Control Single Visit', 'Cockroach/ant general pest control', '1-2 hrs', 1299.00),
('SRV_PAINTING','Home Painting', 'Wall painting per room', '1-3 days', 2999.00),
('SRV_ELECTRIC','Electrical Repair', 'Electrical troubleshooting and small fixes', '1-2 hrs', 999.00);

-- Map services to categories
INSERT INTO service_categories (service_id, category_id)
SELECT s.id, c.id FROM services s JOIN categories c ON
  ( (s.code LIKE 'SRV_CLEAN_%' AND c.slug = 'cleaning') OR
    (s.code LIKE 'SRV_AC_%' AND c.slug = 'ac-repair') OR
    (s.code = 'SRV_PLUMB_REPAIR' AND c.slug = 'plumbing') OR
    (s.code = 'SRV_CARPENTRY' AND c.slug = 'carpentry') OR
    (s.code = 'SRV_SALON_HOME' AND c.slug = 'salon') OR
    (s.code = 'SRV_LAUNDRY' AND c.slug = 'laundry') OR
    (s.code = 'SRV_PEST_SINGLE' AND c.slug = 'pest-control') OR
    (s.code = 'SRV_PAINTING' AND c.slug = 'painting') OR
    (s.code = 'SRV_ELECTRIC' AND c.slug = 'electrician')
  );

-- Technicians
INSERT INTO technicians (name, phone, rating, reviews, skills) VALUES
('Ravi Kumar','9000011111',4.8,156,'Home Cleaning'),
('Priya Singh','9000012222',4.9,203,'Salon, Beauty'),
('Aman Patel','9000013333',4.7,98,'AC Repair'),
('Vikram Sharma','9000014444',4.6,142,'AC Repair'),
('Rahul Verma','9000015555',4.8,167,'Plumbing'),
('Suresh Kumar','9000016666',4.9,121,'Carpentry');

-- Seed users (using bcrypt hashes generated in environment)
INSERT INTO users (name, email, password, phone, role) VALUES
('Admin User','admin@serviceflex.com','$2y$10$BL8bd2sksps/XiajxIbEnOPWx/B5a27aqWsoJN4Im94YOBSuEmUwa','9999999999','admin'),
('Demo User','demo@serviceflex.com','$2y$10$AzJO0YD77n.wV6T2MUNGnOekVrTCKTAsAwW8SUl0J0Ph5b96.MNtW','9000012345','user');

-- Seed bookings for demo user (user_id = 2)
INSERT INTO bookings (user_id, service_id, technician_id, name, phone, address, date, time_slot, amount, status, payment_status)
VALUES
(2, (SELECT id FROM services WHERE code='SRV_CLEAN_HOME' LIMIT 1), (SELECT id FROM technicians WHERE name='Ravi Kumar' LIMIT 1), 'Demo User','9000012345','12 Green Park, Block B','2026-05-05','10:00 AM - 12:00 PM',2799.00,'confirmed','paid'),
(2, (SELECT id FROM services WHERE code='SRV_AC_SERVICE' LIMIT 1), (SELECT id FROM technicians WHERE name='Aman Patel' LIMIT 1), 'Demo User','9000012345','74 Lakeview Road','2026-05-10','02:00 PM - 04:00 PM',1499.00,'confirmed','paid');

-- Payments for bookings
INSERT INTO payments (booking_id, amount, method, transaction_id, status)
VALUES
((SELECT id FROM bookings WHERE user_id=2 AND service_id=(SELECT id FROM services WHERE code='SRV_CLEAN_HOME') LIMIT 1),2799.00,'card','TXN1001','success'),
((SELECT id FROM bookings WHERE user_id=2 AND service_id=(SELECT id FROM services WHERE code='SRV_AC_SERVICE') LIMIT 1),1499.00,'card','TXN1002','success');

-- Reviews for bookings
INSERT INTO reviews (booking_id, rating, comment)
VALUES
((SELECT id FROM bookings WHERE user_id=2 AND service_id=(SELECT id FROM services WHERE code='SRV_CLEAN_HOME') LIMIT 1),5,'Excellent cleaning, very thorough!'),
((SELECT id FROM bookings WHERE user_id=2 AND service_id=(SELECT id FROM services WHERE code='SRV_AC_SERVICE') LIMIT 1),4,'Quick and effective repair.');

-- Example settings
INSERT INTO settings (`key`,`value`) VALUES
('platform_name','ServiceFlex'),
('support_email','help@serviceflex.demo');

-- Final notes: adapt passwords or re-seed using PHP scripts if you change password algorithm.
