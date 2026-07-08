import { auth } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ================= REGISTER =================

window.register = async function () {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    if (email === "") {
        alert("Please enter email");
        return;
    }

    if (password.length < 6) {
        alert("Password should contain at least 6 characters");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    try {

        await createUserWithEmailAndPassword(auth, email, password);

        alert("Registration Successful 🎉");

        window.location.href = "index.html";

    } catch (error) {

        alert(error.message);

    }

};

// ================= LOGIN =================

window.login = async function () {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please enter email and password");
        return;
    }

    try {

        await signInWithEmailAndPassword(auth, email, password);

        alert("Login Successful ✅");

        window.location.href = "dashboard.html";

    } catch (error) {

        alert(error.message);

    }

};

// ================= LOGOUT =================

window.logout = async function () {

    try {

        await signOut(auth);

        window.location.href = "index.html";

    } catch (error) {

        alert(error.message);

    }

};

// ================= CHECK LOGIN =================

onAuthStateChanged(auth, (user) => {

    const page = window.location.pathname;

    // If user is not logged in and tries to open dashboard
    if (!user && page.includes("dashboard.html")) {

        window.location.href = "index.html";

    }

});