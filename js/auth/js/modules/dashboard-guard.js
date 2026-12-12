
import { auth, db } from "../firebase/config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const logoutButton = document.getElementById("logoutButton");

const currentPage = window.location.pathname;

const isAdminPage = currentPage.includes("/admin/");

onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.replace("../index.html");
        return;
    }

    try {
        const tokenResult = await user.getIdTokenResult(true);
        const isAdmin = tokenResult.claims.admin === true;

        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            await signOut(auth);
            window.location.replace("../index.html");
            return;
        }

        const profile = userSnap.data();

        if (profile.status === "suspended") {
            await signOut(auth);
            window.location.replace("../index.html");
            return;
        }

        if (isAdminPage && !isAdmin) {
            window.location.replace("../user/dashboard.html");
            return;
        }

        if (!isAdminPage && isAdmin) {
            window.location.replace("../admin/dashboard.html");
            return;
        }

    } catch (error) {
        console.error("Dashboard security error:", error);
        await signOut(auth);
        window.location.replace("../index.html");
    }
});

logoutButton?.addEventListener("click", async () => {
    try {
        await signOut(auth);
        window.location.replace("../index.html");
    } catch (error) {
        console.error("Logout error:", error);
        alert("Unable to sign out. Please try again.");
    }
});
