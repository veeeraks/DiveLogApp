import { initializeApp } from "firebase/app"
import { getFirestore,Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDQzVFUT4SPwBVWV7QLXXrs92-cS_zrsc0",
  authDomain: "dive-log-app-20114.firebaseapp.com",
  projectId: "dive-log-app-20114",
  storageBucket: "dive-log-app-20114.firebasestorage.app",
  messagingSenderId: "253411697716",
  appId: "1:253411697716:web:8974258a9c78ab3bd39661"
};

const app = initializeApp(firebaseConfig)
const firestore: Firestore = getFirestore(app)
export {
firestore
}