import { auth, db } from "./firebase-config.js";

import {
    collection,
    addDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

let currentUser = null;
let editingId = null;

// ==========================
// Check Login
// ==========================

onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    currentUser = user;

    document.getElementById("userEmail").innerHTML =
        currentUser.email;

    loadNotes();

});

// ==========================
// Add Note
// ==========================

window.addNote = async function () {

    const title = document.getElementById("title").value.trim();
    const note = document.getElementById("note").value.trim();

    if (title === "" || note === "") {

        alert("Please fill all fields");

        return;

    }

    try {

        if (editingId == null) {

            await addDoc(collection(db, "notes"), {

                uid: currentUser.uid,

                title: title,

                note: note,

                created: new Date()

            });

            alert("Note Added");

        }

        else {

            await updateDoc(doc(db, "notes", editingId), {

                title: title,

                note: note

            });

            editingId = null;

            document.getElementById("saveBtn").innerHTML =
                "Add Note";

            alert("Note Updated");

        }

        document.getElementById("title").value = "";

        document.getElementById("note").value = "";

        loadNotes();

    }

    catch (error) {

        alert(error.message);

    }

};

// ==========================
// Load Notes
// ==========================

async function loadNotes() {

    const notesContainer =
        document.getElementById("notes");

    notesContainer.innerHTML = "";

    const q = query(

        collection(db, "notes"),

        where("uid", "==", currentUser.uid)

    );

    const querySnapshot = await getDocs(q);

    querySnapshot.forEach((document) => {

        const data = document.data();

        notesContainer.innerHTML += `

        <div class="note-card">

            <h3>${data.title}</h3>

            <p>${data.note}</p>

            <div class="buttons">

                <button
                onclick="editNote('${document.id}',
                '${data.title}',
                \`${data.note}\`)">

                Edit

                </button>

                <button
                onclick="deleteNote('${document.id}')">

                Delete

                </button>

            </div>

        </div>

        `;

    });

}
// ==========================
// Edit Note
// ==========================

window.editNote = function (id, title, note) {

    editingId = id;

    document.getElementById("title").value = title;
    document.getElementById("note").value = note;

    document.getElementById("saveBtn").innerHTML = "Update Note";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};

// ==========================
// Delete Note
// ==========================

window.deleteNote = async function (id) {

    const confirmDelete = confirm("Are you sure you want to delete this note?");

    if (!confirmDelete) return;

    try {

        await deleteDoc(doc(db, "notes", id));

        alert("Note Deleted Successfully");

        loadNotes();

    }

    catch (error) {

        alert(error.message);

    }

};

// ==========================
// Search Notes
// ==========================

window.searchNotes = function () {

    const search =
        document.getElementById("search").value.toLowerCase();

    const cards =
        document.querySelectorAll(".note-card");

    cards.forEach(card => {

        const title =
            card.querySelector("h3").innerText.toLowerCase();

        const note =
            card.querySelector("p").innerText.toLowerCase();

        if (title.includes(search) || note.includes(search)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

};

// ==========================
// Logout
// ==========================

window.logout = async function () {

    const choice = confirm("Do you really want to logout?");

    if (!choice) return;

    try {

        await signOut(auth);

        alert("Logged Out Successfully");

        window.location.href = "index.html";

    }

    catch (error) {

        alert(error.message);

    }

};

// ==========================
// Empty Notes Message
// ==========================

function checkEmptyNotes() {

    const notes =
        document.getElementById("notes");

    if (notes.children.length === 0) {

        notes.innerHTML = `

        <div class="empty">

            <img src="images/logo.png" width="180">

            <h2>No Notes Found</h2>

            <p>Create your first note 😊</p>

        </div>

        `;

    }

}

// Run after loading notes
setTimeout(() => {

    checkEmptyNotes();

}, 500);
