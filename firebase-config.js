import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDaz9kLX8G-3m9wp5mkSmMhfng71kjc0Pk",
    authDomain: "astraa-esports-tournaments.firebaseapp.com",
    projectId: "astraa-esports-tournaments",
    storageBucket: "astraa-esports-tournaments.firebasestorage.app",
    messagingSenderId: "988395027151",
    appId: "1:988395027151:web:c93f5e039876a84d1f95ba"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(firebaseApp);
export const firestore = getFirestore(firebaseApp);