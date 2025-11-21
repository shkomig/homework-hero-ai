
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "myapp-1763718968",
  appId: "1:706538904688:web:e145ac557284e0357368b5",
  storageBucket: "myapp-1763718968.appspot.com",
  apiKey: "AIzaSyBkk240gxrjoPzeqxE-_Y9z2cksy8tyLrY",
  authDomain: "myapp-1763718968.firebaseapp.com",
  messagingSenderId: "706538904688",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

export { app, storage };
