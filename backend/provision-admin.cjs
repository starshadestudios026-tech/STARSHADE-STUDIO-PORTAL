
const { initializeApp, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const {
    getFirestore,
    FieldValue
} = require("firebase-admin/firestore");

// Load your private service account key.
const serviceAccount = require(
    "C:/Users/Administrator/Documents/nihul-os pp/starshade-studios-nihul-os-firebase-adminsdk-fbsvc-2dc74936d7.json"
);

// Initialize Firebase Admin.
initializeApp({
    credential: cert(serviceAccount)
});

const auth = getAuth();
const db = getFirestore();

const uid = "LM7lNb6r4Cbx9IkZbWGWQK2eSbI3";

async function provisionAdmin() {
    try {
        const user = await auth.getUser(uid);

        // Grant trusted administrator privileges.
        await auth.setCustomUserClaims(uid, {
            ...user.customClaims,
            admin: true
        });

        // Create or update the administrator profile.
        await db.collection("users").doc(uid).set({
            uid: uid,
            email: user.email || "",
            displayName: user.displayName || "System Administrator",
            role: "admin",
            status: "active",
            updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });

        console.log("Administrator successfully configured!");

    } catch (error) {
        console.error("Administrator setup failed:", error);
        process.exitCode = 1;
    }
}

provisionAdmin();
