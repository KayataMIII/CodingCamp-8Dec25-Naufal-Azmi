const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");

const filterCategory = document.getElementById("filterCategory");
const filterStatus = document.getElementById("filterStatus");

const taskList = document.getElementById("taskList");
const empty = document.getElementById("empty");
const deleteAllBtn = document.getElementById("deleteAllBtn");

let tasks = [];
let editIndex = null;

// Render tasks
function render() {
  taskList.innerHTML = "";

  let filtered = tasks.filter(t => {
    if (filterCategory.value !== "all" && t.category !== filterCategory.value) return false;
    if (filterStatus.value === "done" && !t.done) return false;
    if (filterStatus.value === "not" && t.done) return false;
    return true;
  });

  if (filtered.length === 0) {
    empty.style.display = "block";
  } else empty.style.display = "none";

  filtered.forEach((task, index) => {
    const card = document.createElement("div");
    card.className = "task-card" + (task.done ? " done" : "");

    card.innerHTML = `
      <div class="task-info">
        <div class="task-title">${task.text}</div>
        <div class="task-meta">${task.category || "No category"} • ${task.date || "No date"}</div>
      </div>

      <div class="task-actions">
        <button class="icon-btn" onclick="toggle(${index})">✓</button>
        <button class="icon-btn" onclick="startEdit(${index})">✎</button>
        <button class="icon-btn delete" onclick="del(${index})">🗑</button>
      </div>
    `;

    taskList.appendChild(card);
  });
}

// Add or Update
addBtn.onclick = function () {
  const text = taskInput.value.trim();
  const cat = categoryInput.value;
  const date = dateInput.value;

  if (!text) return;

  if (editIndex !== null) {
    tasks[editIndex] = { ...tasks[editIndex], text, category: cat, date };
    editIndex = null;
    addBtn.textContent = "+";
    addBtn.classList.remove("btn-cancel");
  } else {
    tasks.push({ text, category: cat, date, done: false });
  }

  taskInput.value = "";
  render();
};

function toggle(i) {
  tasks[i].done = !tasks[i].done;
  render();
}

function startEdit(i) {
  const t = tasks[i];
  taskInput.value = t.text;
  categoryInput.value = t.category;
  dateInput.value = t.date;

  editIndex = i;
  addBtn.textContent = "Save";
}

function del(i) {
  tasks.splice(i, 1);
  render();
}

deleteAllBtn.onclick = function () {
  tasks = [];
  render();
};

filterCategory.onchange = render;
filterStatus.onchange = render;

render();
