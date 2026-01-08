const admin = require('firebase-admin');

let serviceAccount;

// Check if running with environment variable (production) or file (local)
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
} else {
  // Local development - use file
  const path = require('path');
  serviceAccount = require(path.join(__dirname, '../../serviceAccountKey.json'));
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = { admin, db };
