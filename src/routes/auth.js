const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const usersRef = db.collection('users');
    const snapshot = await usersRef.where('email', '==', email).get();

    if (snapshot.empty) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const userDoc = snapshot.docs[0];
    const user = { id: userDoc.id, ...userDoc.data() };

    // Simple password check (for demo purposes)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Update last activity
    await usersRef.doc(userDoc.id).update({
      lastActivity: new Date().toISOString()
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({ user: userWithoutPassword });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, city, department, buyerType } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Name, email, password, and role are required' });
    }

    // Check if email already exists
    const existingUser = await db.collection('users').where('email', '==', email).get();
    if (!existingUser.empty) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const newUser = {
      name,
      email,
      password,
      role,
      city: city || '',
      department: department || '',
      buyerType: buyerType || null,
      isVerified: false,
      status: 'ACTIVE',
      registeredAt: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    };

    const docRef = await db.collection('users').add(newUser);
    const { password: _, ...userWithoutPassword } = { id: docRef.id, ...newUser };

    res.status(201).json({ user: userWithoutPassword });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

module.exports = router;
