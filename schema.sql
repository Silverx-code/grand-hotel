-- Drop old database
DROP DATABASE IF EXISTS hotel_booking_system;

-- Create new
CREATE DATABASE hotel_booking_system;

-- Use it
USE hotel_booking_system;

-- ========================================
-- AUTH TABLES
-- ========================================

CREATE TABLE admin_users (
    admin_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('superadmin', 'manager') DEFAULT 'manager',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================================
-- ROOMS
-- ========================================

CREATE TABLE rooms (
    room_id INT PRIMARY KEY AUTO_INCREMENT,
    room_number VARCHAR(10) UNIQUE NOT NULL,
    room_type ENUM('Single', 'Double', 'Suite', 'Deluxe') NOT NULL,
    capacity INT NOT NULL,
    price_per_night DECIMAL(12, 2) NOT NULL,
    amenities TEXT,
    status ENUM('available', 'occupied', 'maintenance') DEFAULT 'available',
    image_url VARCHAR(512) DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================================
-- BOOKINGS
-- ========================================

CREATE TABLE bookings (
    booking_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    room_id INT NOT NULL,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    number_of_guests INT NOT NULL,
    total_price DECIMAL(12, 2) NOT NULL,
    status ENUM('confirmed', 'cancelled', 'completed') DEFAULT 'confirmed',
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (room_id) REFERENCES rooms(room_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================================
-- DEFAULT ADMIN (password: admin123)
-- ========================================
INSERT INTO admin_users (username, password_hash, role) VALUES
('admin', '$2b$10$CyMbMYEFqGvMIhFWMyGu7eGTPwEHnNFGH/NjFzlbNjA3JkLNn6Kp6', 'superadmin');

-- ========================================
-- SINGLE ROOMS (N15,000 - N30,000)
-- ========================================
INSERT INTO rooms (room_number, room_type, capacity, price_per_night, amenities, status, image_url) VALUES
('101', 'Single', 1,  15000.00, 'WiFi, TV, AC', 'available', 'images/single-101.jpg'),
('102', 'Single', 1,  18500.00, 'WiFi, TV, AC, Reading Lamp', 'available', 'images/single-102.jpg'),
('103', 'Single', 1,  22000.00, 'WiFi, TV, AC, Mini Fridge', 'available', 'images/single-103.jpg'),
('104', 'Single', 1,  26000.00, 'WiFi, TV, AC, Mini Fridge, Balcony', 'available', 'images/single-104.jpg'),
('105', 'Single', 1,  30000.00, 'WiFi, TV, AC, Mini Fridge, Balcony, Safe', 'available', 'images/single-105.jpg');

-- ========================================
-- DOUBLE ROOMS (N50,000 - N90,000)
-- ========================================
INSERT INTO rooms (room_number, room_type, capacity, price_per_night, amenities, status, image_url) VALUES
('201', 'Double', 2,  50000.00, 'WiFi, TV, AC, Mini Bar', 'available', 'images/double-201.jpg'),
('202', 'Double', 2,  58000.00, 'WiFi, TV, AC, Mini Bar, Reading Corner', 'available', 'images/double-202.jpg'),
('203', 'Double', 2,  67000.00, 'WiFi, TV, AC, Mini Bar, Balcony', 'available', 'images/double-203.jpg'),
('204', 'Double', 2,  78000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Safe', 'available', 'images/double-204.jpg'),
('205', 'Double', 2,  90000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Safe, Jacuzzi', 'available', 'images/double-205.jpg');

-- ========================================
-- SUITE ROOMS (N70,000 - N130,000)
-- ========================================
INSERT INTO rooms (room_number, room_type, capacity, price_per_night, amenities, status, image_url) VALUES
('301', 'Suite', 3,  70000.00, 'WiFi, TV, AC, Mini Bar, Balcony', 'available', 'images/suite-301.jpg'),
('302', 'Suite', 3,  82000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Living Area', 'available', 'images/suite-302.jpg'),
('303', 'Suite', 3,  95000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Living Area, Safe', 'available', 'images/suite-303.jpg'),
('304', 'Suite', 3, 108000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Living Area, Safe, Jacuzzi', 'available', 'images/suite-304.jpg'),
('305', 'Suite', 3, 130000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Living Area, Safe, Jacuzzi, Butler Service', 'available', 'images/suite-305.jpg');

-- ========================================
-- DELUXE ROOMS (N80,000 - N150,000)
-- ========================================
INSERT INTO rooms (room_number, room_type, capacity, price_per_night, amenities, status, image_url) VALUES
('401', 'Deluxe', 4,  80000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Jacuzzi', 'available', 'images/deluxe-401.jpg'),
('402', 'Deluxe', 4,  95000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Jacuzzi, Living Room', 'available', 'images/deluxe-402.jpg'),
('403', 'Deluxe', 4, 110000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Jacuzzi, Living Room, Safe', 'available', 'images/deluxe-403.jpg'),
('404', 'Deluxe', 4, 130000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Jacuzzi, Living Room, Safe, Butler Service', 'available', 'images/deluxe-404.jpg'),
('405', 'Deluxe', 4, 150000.00, 'WiFi, TV, AC, Mini Bar, Balcony, Jacuzzi, Living Room, Safe, Butler Service, Private Pool', 'available', 'images/deluxe-405.jpg');

-- ========================================
-- VERIFY
-- ========================================
SELECT COUNT(*) as total_rooms FROM rooms;
SELECT room_type, COUNT(*) as count, MIN(price_per_night) as min_price, MAX(price_per_night) as max_price FROM rooms GROUP BY room_type;
