// Reemplaza los valores de este objeto con los de tu proyecto Firebase.
// Crea el archivo .env.local si prefieres variables de entorno.
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAXDzh3ShUETzYmwcVjq1Sq-l0l-EiGRC0",
  authDomain: "prototipotics.firebaseapp.com",
  projectId: "prototipotics",
  storageBucket: "prototipotics.firebasestorage.app",
  messagingSenderId: "56211381783",
  appId: "1:56211381783:web:c3eef97c38275843700652",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
