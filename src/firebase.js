import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAW6w5hBHXog7uMWIvKeX-blRsrwzMTzqc",
  authDomain: "hackathon-45c83.firebaseapp.com",
  projectId: "hackathon-45c83",
  storageBucket: "hackathon-45c83.firebasestorage.app",
  messagingSenderId: "1085272769938",
  appId: "1:1085272769938:web:ebea3146c39b3e5788ed4b",
  measurementId: "G-6GXE476H7B",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export function registerWithEmail(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export function loginWithEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function logoutFirebase() {
  return signOut(auth);
}

export function onAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}
