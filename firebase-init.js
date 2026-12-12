// Configura este archivo con los datos de tu proyecto Firebase Console.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCYfsOCHgwZFmkCyw5woTpR_2DOsfj35Xc",
  authDomain: "forge-5a079.firebaseapp.com",
  projectId: "forge-5a079",
  storageBucket: "forge-5a079.firebasestorage.app",
  messagingSenderId: "570559951795",
  appId: "1:570559951795:web:6d90f72f56048e1891d1c6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export { RecaptchaVerifier, signInWithPhoneNumber, onAuthStateChanged, signOut, doc, getDoc, setDoc, serverTimestamp };
