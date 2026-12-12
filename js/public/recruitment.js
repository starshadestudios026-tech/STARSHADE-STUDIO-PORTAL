
import { db } from "../firebase/config.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


const applicationForm = document.getElementById("applicationForm");


if (applicationForm) {

    applicationForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const emailAddress = document.getElementById("emailAddress").value.trim();
        const phoneNumber = document.getElementById("phoneNumber").value.trim();
        const interestArea = document.getElementById("interestArea").value;
        const experience = document.getElementById("experience").value.trim();

        const submitButton = applicationForm.querySelector("button");

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        try {

            await addDoc(collection(db, "recruitmentApplications"), {

                fullName: fullName,
                emailAddress: emailAddress,
                phoneNumber: phoneNumber,
                interestArea: interestArea,
                experience: experience,

                status: "pending",
                source: "website",

                createdAt: serverTimestamp()

            });

            alert("Your application has been submitted successfully!");

            applicationForm.reset();

        } catch (error) {

            console.error("Recruitment form error:", error);

            alert("Application could not be submitted. Please try again.");

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Submit Application";

        }

    });

}
