// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB9QW3d4i7HOZ2SwqKDAjcS4scpl6yqTKk",
    authDomain: "test2-23910.firebaseapp.com",
    databaseURL: "https://test2-23910-default-rtdb.firebaseio.com",
    projectId: "test2-23910",
    storageBucket: "test2-23910.firebasestorage.app",
    messagingSenderId: "424399697607",
    appId: "1:424399697607:web:634758d8c94f192cdab0e2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

import {getDatabase, set, get, update, remove, ref, child}
from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const db = getDatabase();

var enterID = document.getElementById("enterID");
var enterName = document.getElementById("enterName");
var enterAge = document.getElementById("enterAge");
var findID = document.getElementById("findID");
var findName = document.getElementById("findName");
var findAge= document.getElementById("findAge");

var insertBtn = document.getElementById("insert")
var updateBtn = document.getElementById("update")
var removeBtn = document.getElementById("remove")
var findBtn = document.getElementById("find")

function insertData() {
    set(ref(db, "People/" + enterID.value), {
        Name: enterName.value,
        ID: enterID.value,
        Age: enterAge.value,
    })
    .then(() => {
        alert("Data added successfullt!!!")
    })
    .catch((error) => {
        alert("Error: " + error)
    })
}

function updateData() {
    update(ref(db, "People/" + enterID.value), {
        Name: enterName.value,
        Age: enterAge.value
    })
    .then(() => {
        alert("Data updated successfully!");
    })
    .catch((error) => {
        alert("error: " + error);
    });
}

function removeData() {
    remove(ref(db, "People/" + enterID.value))
    .then(() => {
        console.log("Data deleted successfully!");
    })
    .catch((error) => {
        console.log("error: " + error);
    });
}

function findData() {
    const dbref = ref(db);

    get(child(dbref, "People/" + findID.value))
    .then((snapshot) => {
        if (snapshot.exists()) {
            findName.innerHTML = "Navn: " + snapshot.val().Name;
            findAge.innerHTML = "Alder " + snapshot.val().Age;
        } else {
            alert("No data found");
        }
    })
    .catch((error) => {
        alert("error: " + error)
    });
}

// Maskinen lytter etter en event (handling) - addEventListener
insertBtn.addEventListener("click", insertData);
updateBtn.addEventListener("click", updateData);
removeBtn.addEventListener("click", removeData);
findBtn.addEventListener("click", findData);
