require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import routes
const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const requirementsRoutes = require('./routes/requirements');
const offersRoutes = require('./routes/offers');
const commitmentsRoutes = require('./routes/commitments');
const listingsRoutes = require('./routes/listings');
const purchaseOffersRoutes = require('./routes/purchaseOffers');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/requirements', requirementsRoutes);
app.use('/api/offers', offersRoutes);
app.use('/api/commitments', commitmentsRoutes);
app.use('/api/listings', listingsRoutes);
app.use('/api/purchase-offers', purchaseOffersRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Yubarta Backend running on http://localhost:${PORT}`);
});
