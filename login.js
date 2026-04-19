// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔑 YOUR FIREBASE CONFIG HERE
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// UI message
const msg = document.getElementById("message");

// SIGN UP
window.signup = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      msg.innerText = "Account Created Successfully!";
      msg.style.color = "green";
    })
    .catch((error) => {
      msg.innerText = error.message;
      msg.style.color = "red";
    });
};

// LOGIN
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      msg.innerText = "Login Successful!";
      msg.style.color = "green";

      // redirect example
      setTimeout(() => {
        window.location.href = "chatbot.html";
      }, 1000);
    })
    .catch((error) => {
      msg.innerText = error.message;
      msg.style.color = "red";
    });
};
