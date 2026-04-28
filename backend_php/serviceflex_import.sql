-- ServiceFlex MySQL import file
-- Creates the database, tables, and seed users/bookings for development.

CREATE DATABASE IF NOT EXISTS serviceflex CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE serviceflex;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(128) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(32),
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(128) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  service_type VARCHAR(128) NOT NULL,
  date DATE NOT NULL,
  time_slot VARCHAR(64),
  address TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL DEFAULT 0,
  status ENUM('confirmed','completed','cancelled','rescheduled') NOT NULL DEFAULT 'confirmed',
  payment_status ENUM('pending','paid','refunded') NOT NULL DEFAULT 'pending',
  technician_id VARCHAR(64),
  technician_name VARCHAR(128),
  technician_rating DECIMAL(3,2),
  technician_reviews INT,
  review_rating INT,
  review_comment TEXT,
  review_submitted_at DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO users (name, email, password, phone, role) VALUES
('Admin User', 'admin@serviceflex.com', '$2y$10$BL8bd2sksps/XiajxIbEnOPWx/B5a27aqWsoJN4Im94YOBSuEmUwa', '9999999999', 'admin'),
('Demo User', 'demo@serviceflex.com', '$2y$10$AzJO0YD77n.wV6T2MUNGnOekVrTCKTAsAwW8SUl0J0Ph5b96.MNtW', '9000012345', 'user');

INSERT INTO bookings (user_id, name, phone, service_type, date, time_slot, address, amount, status, payment_status, technician_id, technician_name, technician_rating, technician_reviews) VALUES
(2, 'Demo User', '9000012345', 'Home Cleaning', '2026-05-05', '10:00 AM - 12:00 PM', '12 Green Park, Block B', 2799.00, 'confirmed', 'paid', 'tech-001', 'Ravi Kumar', 4.8, 156),
(2, 'Demo User', '9000012345', 'AC Repair', '2026-05-10', '02:00 PM - 04:00 PM', '74 Lakeview Road', 1499.00, 'confirmed', 'paid', 'tech-003', 'Aman Patel', 4.7, 98);
