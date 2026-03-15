// Firebase initialization

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyDRsjQ9C2yUbzUj8OYd782ppvoIIl84_lw",
  authDomain: "unilink-campus.firebaseapp.com",
  projectId: "unilink-campus",
  storageBucket: "unilink-campus.firebasestorage.app",
  messagingSenderId: "420718710840",
  appId: "1:420718710840:web:6cba0f776688b79d2796cd"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

