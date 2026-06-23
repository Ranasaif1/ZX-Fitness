import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getApps, initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCpXSCV8pZUVgJE_aaf2e_iC7o9U9idEF8",
  authDomain: "flex-and-fit-gym.firebaseapp.com",
  projectId: "flex-and-fit-gym",
  storageBucket: "flex-and-fit-gym.firebasestorage.app",
  messagingSenderId: "471387482949",
  appId: "1:471387482949:web:a8c2cab264a42bfa03ec2c",
  measurementId: "G-J4R5EV2184"
};

// 1. App initialize
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

// 2. Auth initialize
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

// 3. Database
const db = getFirestore(app);

export { auth, db };
