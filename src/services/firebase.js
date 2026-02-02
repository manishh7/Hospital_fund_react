// src/services/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// 🔥 Firebase configuration (same project you used in Streamlit)
const firebaseConfig = {
    apiKey: "AIzaSyC755LDLAl-diRw0AFvcM6WkuI-H2yJ6oA",
    authDomain: "govt-hospital-tracker.firebaseapp.com",
    projectId: "govt-hospital-tracker",
    databaseURL: "https://govt-hospital-tracker.firebaseio.com",
    storageBucket: "govt-hospital-tracker.firebasestorage.app",
    messagingSenderId: "853008254147",
    appId: "1:853008254147:web:58075f632afb64a0ae0e76",
};

// 🚀 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔌 Services
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
// 📤 Exports
export { db, auth, storage };
