const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

const COLLECTION = 'commitments';

// GET /api/commitments - Get all commitments
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection(COLLECTION).get();
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(items);
  } catch (error) {
    console.error('Get commitments error:', error);
    res.status(500).json({ error: 'Failed to fetch commitments' });
  }
});

// GET /api/commitments/:id - Get commitment by ID
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Commitment not found' });
    }
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Get commitment error:', error);
    res.status(500).json({ error: 'Failed to fetch commitment' });
  }
});

// POST /api/commitments - Create new commitment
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
    console.error('Create commitment error:', error);
    res.status(500).json({ error: 'Failed to create commitment' });
  }
});

// PUT /api/commitments/:id - Update commitment
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    delete updateData.id;

    await db.collection(COLLECTION).doc(id).update(updateData);

    const doc = await db.collection(COLLECTION).doc(id).get();
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Update commitment error:', error);
    res.status(500).json({ error: 'Failed to update commitment' });
  }
});

// DELETE /api/commitments/:id - Delete commitment
router.delete('/:id', async (req, res) => {
  try {
    await db.collection(COLLECTION).doc(req.params.id).delete();
    res.json({ success: true });
  } catch (error) {
    console.error('Delete commitment error:', error);
    res.status(500).json({ error: 'Failed to delete commitment' });
  }
});

module.exports = router;
