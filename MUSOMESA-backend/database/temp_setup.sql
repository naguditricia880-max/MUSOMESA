CREATE DATABASE IF NOT EXISTS musomesa_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'musomesa'@'localhost' IDENTIFIED BY 'YourPass123!';
GRANT ALL PRIVILEGES ON musomesa_db.* TO 'musomesa'@'localhost';
FLUSH PRIVILEGES;
