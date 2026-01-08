const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

const COLLECTION = 'purchaseOffers';

// GET /api/purchase-offers - Get all purchase offers
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection(COLLECTION).orderBy('createdAt', 'desc').get();
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(items);
  } catch (error) {
    console.error('Get purchase offers error:', error);
    res.status(500).json({ error: 'Failed to fetch purchase offers' });
  }
});

// GET /api/purchase-offers/:id - Get purchase offer by ID
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Purchase offer not found' });
    }
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Get purchase offer error:', error);
    res.status(500).json({ error: 'Failed to fetch purchase offer' });
  }
});

// POST /api/purchase-offers - Create new purchase offer
router.post('/', async (req, res) => {
  try {
    const data = {
      ...req.body,
      createdAt: new Date().toISOString()
    };

    let docRef;
    if (req.body.id) {
      docRef = db.collection(COLLECTION).doc(req.body.id);
      await docRef.set(data);
    } else {
      docRef = await db.collection(COLLECTION).add(data);
    }

    const doc = await docRef.get();
    res.status(201).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Create purchase offer error:', error);
    res.status(500).json({ error: 'Failed to create purchase offer' });
  }
});

// PUT /api/purchase-offers/:id - Update purchase offer
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    delete updateData.id;

    await db.collection(COLLECTION).doc(id).update(updateData);

    const doc = await db.collection(COLLECTION).doc(id).get();
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Update purchase offer error:', error);
    res.status(500).json({ error: 'Failed to update purchase offer' });
  }
});

// DELETE /api/purchase-offers/:id - Delete purchase offer
router.delete('/:id', async (req, res) => {
  try {
    await db.collection(COLLECTION).doc(req.params.id).delete();
    res.json({ success: true });
  } catch (error) {
    console.error('Delete purchase offer error:', error);
    res.status(500).json({ error: 'Failed to delete purchase offer' });
  }
});

module.exports = router;
