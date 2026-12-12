  // Import the functions you need from the SDKs you need
  import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  
  import { getAuth } from
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
  
  import { getFirestore } from
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyByqehq21cA62A4IRHbc83mVN0jnzxNuQ8",
    authDomain: "starshade-studios-nihul-os.firebaseapp.com",
    projectId: "starshade-studios-nihul-os",
    storageBucket: "starshade-studios-nihul-os.firebasestorage.app",
    messagingSenderId: "357922457145",
    appId: "1:357922457145:web:271b8f1efd27fa9422efe8",
    measurementId: "G-Z62H0GJ0HK"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  export const auth = getAuth(app);
  export const db = getFirestore(app);
