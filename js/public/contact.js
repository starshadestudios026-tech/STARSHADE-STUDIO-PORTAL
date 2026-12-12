
import { db } from "../js/firebase/config.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


const contactForm = document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const submitButton = contactForm.querySelector("button");

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {

            await addDoc(collection(db, "contactMessages"), {

                name: name,
                email: email,
                subject: subject,
                message: message,

                status: "new",
                source: "website",

                createdAt: serverTimestamp()

            });

            alert("Your message has been submitted successfully!");

            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            alert("Message could not be submitted. Please try again.");

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        }

    });

}
