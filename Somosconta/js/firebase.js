
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "COLOQUE_A_SUA_API_KEY",
  authDomain: "SEU-PROJECTO.firebaseapp.com",
  projectId: "SEU-PROJECTO",
  storageBucket: "SEU-PROJECTO.firebasestorage.app",
  messagingSenderId: "COLOQUE_O_SENDER_ID",
  appId: "COLOQUE_O_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
