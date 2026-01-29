import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyA7-pgk0W_TuAX_FDKLTwKvheQzHXELFgU',
  authDomain: 'dexter-linktree.firebaseapp.com',
  projectId: 'dexter-linktree',
  storageBucket: 'dexter-linktree.firebasestorage.app',
  messagingSenderId: '601031071815',
  appId: '1:601031071815:web:ed636282acef909d50f962',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
