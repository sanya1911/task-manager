import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


// ================= SIGNUP =================
window.signup = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Enter email & password");
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Signup successful");
  } catch (e) {
    console.error(e);
    alert(e.message);
  }
};


// ================= LOGIN =================
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful");
    window.location.href = "dashboard.html";
  } catch (e) {
    console.error(e);
    alert(e.message);
  }
};


// ================= CREATE PROJECT =================
window.createProject = async function () {
  console.log("createProject clicked");

  const name = document.getElementById("projectName").value;

  if (!name) {
    alert("Enter project name");
    return;
  }

  try {
    await addDoc(collection(db, "projects"), { name });

    alert("Project created");

    document.getElementById("projectName").value = "";

    loadProjects();
  } catch (e) {
    console.error("Project error:", e);
    alert("Error creating project");
  }
};


// ================= LOAD PROJECTS =================
async function loadProjects() {
  const snap = await getDocs(collection(db, "projects"));

  const list = document.getElementById("projectList");
  const select = document.getElementById("projectSelect");

  if (!list || !select) return;

  list.innerHTML = "";
  select.innerHTML = '<option value="">Select Project</option>';

  snap.forEach((docItem) => {
    const data = docItem.data();

    // list
    const li = document.createElement("li");
    li.textContent = data.name;
    list.appendChild(li);

    // dropdown
    const option = document.createElement("option");
    option.value = data.name;
    option.textContent = data.name;
    select.appendChild(option);
  });
}


// ================= ADD TASK =================
window.addTask = async function () {
  console.log("addTask clicked");

  const task = document.getElementById("taskInput").value;
  const project = document.getElementById("projectSelect").value;

  if (!task || !project) {
    alert("Enter task and select project");
    return;
  }

  try {
    await addDoc(collection(db, "tasks"), {
      text: task,
      project: project
    });

    alert("Task added");

    document.getElementById("taskInput").value = "";

    loadTasks();
  } catch (e) {
    console.error("Task error:", e);
    alert("Error adding task");
  }
};


// ================= LOAD TASKS =================
async function loadTasks() {
  const snap = await getDocs(collection(db, "tasks"));

  const list = document.getElementById("taskList");
  if (!list) return;

  list.innerHTML = "";

  snap.forEach((docItem) => {
    const li = document.createElement("li");
    li.textContent = docItem.data().text;
    list.appendChild(li);
  });
}


// ================= PAGE LOAD =================
window.onload = function () {
  loadProjects();
  loadTasks();
};