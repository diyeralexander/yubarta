const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

const COLLECTION = 'offers';

// GET /api/offers - Get all offers
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection(COLLECTION).orderBy('createdAt', 'desc').get();
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(items);
  } catch (error) {
    console.error('Get offers error:', error);
    res.status(500).json({ error: 'Failed to fetch offers' });
  }
});

// GET /api/offers/:id - Get offer by ID
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Offer not found' });
    }
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Get offer error:', error);
    res.status(500).json({ error: 'Failed to fetch offer' });
  }
});

// POST /api/offers - Create new offer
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
    console.error('Create offer error:', error);
    res.status(500).json({ error: 'Failed to create offer' });
  }
});

// PUT /api/offers/:id - Update offer
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    delete updateData.id;

    await db.collection(COLLECTION).doc(id).update(updateData);

    const doc = await db.collection(COLLECTION).doc(id).get();
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Update offer error:', error);
    res.status(500).json({ error: 'Failed to update offer' });
  }
});

// DELETE /api/offers/:id - Delete offer
router.delete('/:id', async (req, res) => {
  try {
    await db.collection(COLLECTION).doc(req.params.id).delete();
    res.json({ success: true });
  } catch (error) {
    console.error('Delete offer error:', error);
    res.status(500).json({ error: 'Failed to delete offer' });
  }
});

module.exports = router;
