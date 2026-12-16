import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBcD-m7gF4mjuWFK5xB8K5pjHPZ78ne8zg",
  authDomain: "isimafiyasi-fe084.firebaseapp.com",
  projectId: "isimafiyasi-fe084",
  storageBucket: "isimafiyasi-fe084.firebasestorage.app",
  messagingSenderId: "560295101039",
  appId: "1:560295101039:web:74f1901468d7050182439a"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)