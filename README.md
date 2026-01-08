# Yubarta SupplyX Backend

Backend API server for the Yubarta SupplyX platform.

## Tech Stack

- Node.js + Express
- Firebase Admin SDK
- Firestore Database

## Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Configure Firebase

The `serviceAccountKey.json` file should be in the backend folder. (Already configured)

### 3. Seed the database

Run this command once to populate Firestore with initial test data:

```bash
npm run seed
```

### 4. Start the server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- `GET /api/health` - Check server status

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Requirements (Module 1: Sourcing)
- `GET /api/requirements` - Get all requirements
- `GET /api/requirements/:id` - Get requirement by ID
- `POST /api/requirements` - Create requirement
- `PUT /api/requirements/:id` - Update requirement
- `DELETE /api/requirements/:id` - Delete requirement

### Offers (Module 1: Sourcing)
- `GET /api/offers` - Get all offers
- `GET /api/offers/:id` - Get offer by ID
- `POST /api/offers` - Create offer
- `PUT /api/offers/:id` - Update offer
- `DELETE /api/offers/:id` - Delete offer

### Commitments
- `GET /api/commitments` - Get all commitments
- `GET /api/commitments/:id` - Get commitment by ID
- `POST /api/commitments` - Create commitment
- `PUT /api/commitments/:id` - Update commitment
- `DELETE /api/commitments/:id` - Delete commitment

### Listings (Module 2: Marketplace)
- `GET /api/listings` - Get all listings
- `GET /api/listings/:id` - Get listing by ID
- `POST /api/listings` - Create listing
- `PUT /api/listings/:id` - Update listing
- `DELETE /api/listings/:id` - Delete listing

### Purchase Offers (Module 2: Marketplace)
- `GET /api/purchase-offers` - Get all purchase offers
- `GET /api/purchase-offers/:id` - Get purchase offer by ID
- `POST /api/purchase-offers` - Create purchase offer
- `PUT /api/purchase-offers/:id` - Update purchase offer
- `DELETE /api/purchase-offers/:id` - Delete purchase offer

## Test Credentials

After seeding, use these credentials to log in:

| Role | Email | Password |
|------|-------|----------|
| Admin | zania.roa@yubarta.com.co | 123 |
| Buyer | siddartharoa@hotmail.com | 123 |
| Seller | joralroa@gmail.com | 123 |
| Seller | chatarras@gmail.com | 123 |
| Seller | arca@gmail.com | 123 |
