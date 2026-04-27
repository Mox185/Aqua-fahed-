/**
 * src/core/di/injection_container.ts
 *
 * Dependency injection setup for the AQUAFlow application.
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';
import firebaseConfig from '../../../firebase-applet-config.json';
import { seedInitialData } from '../utils/seeder';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, (firebaseConfig as any).firestoreDatabaseId);
export const rtdb = getDatabase(app);

// Connection test
async function testConnection() {
  try {
    // Attempting to fetch a doc from products collection to verify connectivity
    await getDocFromServer(doc(db, 'products', 'test_doc_id'));
    console.log("Firebase connection established successfully.");
  } catch (error: any) {
    // If it's a permission error, it's likely because the user isn't logged in yet
    // which is expected at startup. We ignore it here.
    if (error.code === 'permission-denied') {
      console.log("Firebase initialized. Waiting for authentication to access secured data.");
    } else {
      console.warn("Firebase connection status:", error.message);
    }
  }
}

testConnection();
