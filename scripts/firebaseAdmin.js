const fs = require('fs');
const path = require('path');
const { initializeApp, cert, applicationDefault } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

const keyPath = path.join(__dirname, '..', 'serviceAccountKey.json');
const projectId = process.env.FIREBASE_PROJECT_ID || 'curierulperfect';

function getCredential() {
  if (fs.existsSync(keyPath)) return cert(require(keyPath));
  // Falls back to GOOGLE_APPLICATION_CREDENTIALS / `gcloud auth application-default login`.
  return applicationDefault();
}

initializeApp({ credential: getCredential(), projectId });

module.exports = { db: getFirestore() };
