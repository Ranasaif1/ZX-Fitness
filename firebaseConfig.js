import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Database ke liye import kiya
// Nayi imports local storage ke liye
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
// Aapki app ki Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCpXSCV8pZUVgJE_aaf2e_iC7o9U9idEF8",
  authDomain: "flex-and-fit-gym.firebaseapp.com",
  projectId: "flex-and-fit-gym",
  storageBucket: "flex-and-fit-gym.firebasestorage.app",
  messagingSenderId: "471387482949",
  appId: "1:471387482949:web:a8c2cab264a42bfa03ec2c",
  measurementId: "G-J4R5EV2184"
};

const app = initializeApp(firebaseConfig);

// ✅ Auth ab AsyncStorage use karega (Auto-login feature)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);

export { auth, db };
