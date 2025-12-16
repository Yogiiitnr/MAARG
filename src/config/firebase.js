// Demo mode - Firebase mock configuration
// This allows the app to run without actual Firebase credentials

const firebaseConfig = {
  apiKey: 'demo-api-key',
  authDomain: 'maarg-demo.firebaseapp.com',
  projectId: 'maarg-demo',
  storageBucket: 'maarg-demo.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abcdef',
  measurementId: 'G-DEMO123'
};

// Mock Firebase services for demo mode
export const auth = {
  currentUser: null,
  onAuthStateChanged: (callback) => {
    callback(null);
    return () => {};
  },
};

export const db = {};
export const storage = {};

export default { name: 'maarg-demo' };
