import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

const firebaseConfig = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

let db;
let auth;

if (!firebaseConfig.apiKey) {
    // ponytail: no real Firebase project configured — stub auth so the app
    // still renders (login/watchlist features just won't work). Real fix
    // is setting REACT_APP_FIREBASE_* in .env.local.
    console.warn("⚠️ Firebase not configured — running without auth/watchlist. Set REACT_APP_FIREBASE_API_KEY to enable.");
    auth = {
        currentUser: null,
        onAuthStateChanged: (cb) => { cb(null); return () => {}; },
        signOut: async () => {},
        createUserWithEmailAndPassword: async () => { throw new Error("Firebase not configured"); },
        signInWithEmailAndPassword: async () => { throw new Error("Firebase not configured"); },
    };
    db = { collection: () => { throw new Error("Firebase not configured"); } };
} else {
    const firebaseApp = firebase.initializeApp(firebaseConfig);
    db = firebaseApp.firestore();
    auth = firebase.auth();
}

export { db, auth };
