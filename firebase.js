import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAskgkN6VS44KzYCyyBlEqwZmHw24IHVQc",
  authDomain: "birthday-e9844.firebaseapp.com",
  projectId: "birthday-e9844",
  storageBucket: "birthday-e9844.firebasestorage.app",
  messagingSenderId: "165684530441",
  appId: "1:165684530441:web:8ecacce0c480a724f357d8"
};

const app = initializeApp(firebaseConfig);
export const auth=getAuth(app);