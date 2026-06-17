CREATE DATABASE IF NOT EXISTS learnhub_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'learnhub'@'localhost' IDENTIFIED BY 'YourPass123!';
GRANT ALL PRIVILEGES ON learnhub_db.* TO 'learnhub'@'localhost';
FLUSH PRIVILEGES;
