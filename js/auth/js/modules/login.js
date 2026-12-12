
import { auth, db } from "../../../js/firebase/config.js";

import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");
const forgotPassword = document.getElementById("forgotPassword");

function showMessage(message, isError = true) {
    loginMessage.textContent = message;
    loginMessage.style.color = isError ? "#ff6b6b" : "#4ade80";
}

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const rememberMe = document.getElementById("rememberMe").checked;

    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";
    showMessage("");

    try {
        await setPersistence(
            auth,
            rememberMe ? browserLocalPersistence : browserSessionPersistence
        );

        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        // Check the trusted Firebase Admin custom claim.
        const tokenResult = await user.getIdTokenResult(true);
        const isAdmin = tokenResult.claims.admin === true;

        // Check the user's profile document.
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            await signOut(auth);
            showMessage("Your account profile has not been set up. Contact the system administrator.");
            return;
        }

        const profile = userSnap.data();

        if (profile.status === "suspended") {
            await signOut(auth);
            showMessage("This account is suspended. Contact the system administrator.");
            return;
        }

        if (isAdmin) {
            window.location.href = "admin/dashboard.html";
        } else {
            window.location.href = "user/dashboard.html";
        }

    } catch (error) {
        console.error("Login error:", error);

        const messages = {
            "auth/invalid-credential": "Incorrect email or password.",
            "auth/user-disabled": "This account has been disabled.",
            "auth/too-many-requests": "Too many attempts. Please try again later.",
            "auth/network-request-failed": "Network error. Check your internet connection."
        };

        showMessage(messages[error.code] || "Unable to sign in. Please try again.");
    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Sign In";
    }
});

forgotPassword.addEventListener("click", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (!email) {
        showMessage("Enter your email address first.");
        return;
    }

    try {
        await sendPasswordResetEmail(auth, email);
        showMessage("Password reset email sent. Check your inbox.", false);
    } catch (error) {
        console.error("Password reset error:", error);
        showMessage("Could not send the reset email. Check the address and try again.");
    }
});
