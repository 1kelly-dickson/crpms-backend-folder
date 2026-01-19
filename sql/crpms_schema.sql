-- Database: CRPMS
CREATE DATABASE IF NOT EXISTS CRPMS;
USE CRPMS;

CREATE TABLE IF NOT EXISTS Services (
  ServiceCode VARCHAR(50) PRIMARY KEY,
  ServiceName VARCHAR(255) NOT NULL,
  ServicePrice DECIMAL(12,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS Car (
  PlateNumber VARCHAR(50) PRIMARY KEY,
  type VARCHAR(100),
  Model VARCHAR(100),
  ManufacturingYear INT,
  DriverPhone VARCHAR(20),
  MechanicName VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS ServiceRecord (
  RecordNumber VARCHAR(50) PRIMARY KEY,
  PlateNumber VARCHAR(50),
  ServiceCode VARCHAR(50),
  ServiceDate DATE,
  FOREIGN KEY (PlateNumber) REFERENCES Car(PlateNumber) ON DELETE SET NULL,
  FOREIGN KEY (ServiceCode) REFERENCES Services(ServiceCode) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS Payment (
  PaymentNumber VARCHAR(50) PRIMARY KEY,
  RecordNumber VARCHAR(50),
  AmountPaid DECIMAL(12,2),
  PaymentDate DATETIME,
  ReceivedBy VARCHAR(100),
  FOREIGN KEY (RecordNumber) REFERENCES ServiceRecord(RecordNumber) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS UserAccount (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE,
  password_hash VARCHAR(255)
);

-- Seed user: username 'admin', password 'password'
INSERT IGNORE INTO UserAccount (username, password_hash) VALUES
('admin', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Seed services
INSERT IGNORE INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES
('ENG_REP', 'Engine repair', 150000.00),
('TRANS_REP', 'Transmission repair', 80000.00),
('OIL_CHG', 'Oil Change', 60000.00),
('CHAIN_REP', 'Chain replacement', 40000.00),
('DISC_REP', 'Disc replacement', 400000.00),
('WHEEL_ALIGN', 'Wheel alignment', 5000.00);
