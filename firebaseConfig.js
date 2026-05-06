import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAXYYncdQRjbkc-nfi0pZCNhUKsmrWy9i0",
  authDomain: "site-aniversario-f5d0a.firebaseapp.com",
  databaseURL: "https://site-aniversario-f5d0a-default-rtdb.firebaseio.com",
  projectId: "site-aniversario-f5d0a",
  storageBucket: "site-aniversario-f5d0a.firebasestorage.app",
  messagingSenderId: "769308024241",
  appId: "1:769308024241:web:f83b4b752b48e466d13190",
  measurementId: "G-F60W96JF7Q"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
