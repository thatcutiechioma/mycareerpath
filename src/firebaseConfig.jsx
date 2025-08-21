import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyAIyUDvh4IUG84kHr3bSwQVJITfVTJUPAA",
//   authDomain: "mycareerpath-fd291.firebaseapp.com",
//   projectId: "mycareerpath-fd291",
//   storageBucket: "mycareerpath-fd291.firebasestorage.app",
//   messagingSenderId: "265907791579",
//   appId: "1:265907791579:web:b13672cb434d38631a8efe"
// };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;