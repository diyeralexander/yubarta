const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

const COLLECTION = 'requirements';

// GET /api/requirements - Get all requirements
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection(COLLECTION).orderBy('createdAt', 'desc').get();
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(items);
  } catch (error) {
    console.error('Get requirements error:', error);
    res.status(500).json({ error: 'Failed to fetch requirements' });
  }
});

// GET /api/requirements/:id - Get requirement by ID
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection(COLLECTION).doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Requirement not found' });
    }
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Get requirement error:', error);
    res.status(500).json({ error: 'Failed to fetch requirement' });
  }
});

// POST /api/requirements - Create new requirement
router.post('/', async (req, res) => {
  try {
    const data = {
      ...req.body,
      createdAt: new Date().toISOString()
    };

    // Use provided ID or generate new one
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
    console.error('Create requirement error:', error);
    res.status(500).json({ error: 'Failed to create requirement' });
  }
});

// PUT /api/requirements/:id - Update requirement
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    delete updateData.id;

    await db.collection(COLLECTION).doc(id).update(updateData);

    const doc = await db.collection(COLLECTION).doc(id).get();
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Update requirement error:', error);
    res.status(500).json({ error: 'Failed to update requirement' });
  }
});

// DELETE /api/requirements/:id - Delete requirement
router.delete('/:id', async (req, res) => {
  try {
    await db.collection(COLLECTION).doc(req.params.id).delete();
    res.json({ success: true });
  } catch (error) {
    console.error('Delete requirement error:', error);
    res.status(500).json({ error: 'Failed to delete requirement' });
  }
});

module.exports = router;
