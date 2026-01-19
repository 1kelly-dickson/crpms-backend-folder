# CRPMS Backend

Car Repair and Payment Management System - Backend API

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment:
   - Copy `.env.example` to `.env`
   - Update database credentials in `.env`

3. Setup database:
   - Create MySQL database named `CRPMS`
   - Run the SQL script: `sql/crpms_schema.sql`

4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create new service
- `PUT /api/services/:code` - Update service
- `DELETE /api/services/:code` - Delete service

### Cars
- `GET /api/cars` - Get all cars
- `POST /api/cars` - Create new car
- `PUT /api/cars/:plate` - Update car
- `DELETE /api/cars/:plate` - Delete car

### Service Records
- `GET /api/records` - Get all service records
- `POST /api/records` - Create new service record
- `PUT /api/records/:id` - Update service record
- `DELETE /api/records/:id` - Delete service record

### Payments
- `GET /api/payments` - Get all payments
- `POST /api/payments` - Create new payment
- `PUT /api/payments/:number` - Update payment
- `DELETE /api/payments/:number` - Delete payment

### Reports
- `GET /api/payments/reports/daily?date=YYYY-MM-DD` - Daily payments report
- `GET /api/payments/reports/monthly?month=YYYY-MM` - Monthly payments report
- `GET /api/payments/reports/summary` - Summary statistics

## Default Login
- Username: `admin`
- Password: `password`
