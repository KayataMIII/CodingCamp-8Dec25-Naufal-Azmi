const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const deadlineInput = document.getElementById("deadlineInput");
const addBtn = document.getElementById("addBtn");

const editControls = document.getElementById("editControls");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

const filterCategory = document.getElementById("filterCategory");
const filterStatus = document.getElementById("filterStatus");
const deleteAllBtn = document.getElementById("deleteAllBtn");

const taskList = document.getElementById("taskList");
const emptyHint = document.getElementById("emptyHint");

let tasks = [];
let editIndex = null;


function resetForm() {
    taskInput.value = "";
    categoryInput.value = "";
    deadlineInput.value = "";
}

function showEditMode(show) {
    if (show) {
        addBtn.classList.add("hidden");
        editControls.classList.remove("hidden");
    } else {
        addBtn.classList.remove("hidden");
        editControls.classList.add("hidden");
    }
}


function render() {
    taskList.innerHTML = "";

    const fCat = filterCategory.value;
    const fStat = filterStatus.value;

    const visible = tasks
        .map((t, i) => ({ ...t, idx: i }))
        .filter(t => {
            if (fCat !== "All" && t.category !== fCat) return false;
            if (fStat !== "All" && t.status !== fStat) return false;
            return true;
        });

    if (visible.length === 0) {
        emptyHint.style.display = "block";
        return;
    }

    emptyHint.style.display = "none";

    visible.forEach(t => {
        const card = document.createElement("div");
        card.className = "task-card" + (t.status === "Done" ? " done" : "");

        card.innerHTML = `
            <div class="task-info">
                <div class="task-title">${t.text}</div>
                <div class="task-meta">${t.category} • ${t.date}</div>
            </div>

            <div class="task-actions">
                <button class="icon-btn" onclick="toggleStatus(${t.idx})">✓</button>
                <button class="icon-btn" onclick="startEdit(${t.idx})">✎</button>
                <button class="icon-btn delete" onclick="deleteTask(${t.idx})">🗑</button>
            </div>
        `;

        taskList.appendChild(card);
    });
}


addBtn.onclick = () => {
    if (!taskInput.value.trim()) return alert("Enter a task.");
    if (!categoryInput.value) return alert("Choose a category.");
    if (!deadlineInput.value) return alert("Choose a date.");

    tasks.push({
        text: taskInput.value,
        category: categoryInput.value,
        date: deadlineInput.value,
        status: "Not Done"
    });

    resetForm();
    render();
};


function startEdit(i) {
    editIndex = i;
    const t = tasks[i];

    taskInput.value = t.text;
    categoryInput.value = t.category;
    deadlineInput.value = t.date;

    showEditMode(true);
}


saveBtn.onclick = () => {
    if (editIndex === null) return;

    tasks[editIndex].text = taskInput.value;
    tasks[editIndex].category = categoryInput.value;
    tasks[editIndex].date = deadlineInput.value;

    editIndex = null;
    resetForm();
    showEditMode(false);
    render();
};


cancelBtn.onclick = () => {
    editIndex = null;
    resetForm();
    showEditMode(false);
};


function toggleStatus(i) {
    tasks[i].status = tasks[i].status === "Done" ? "Not Done" : "Done";
    render();
}


function deleteTask(i) {
    tasks.splice(i, 1);

    if (editIndex === i) {
        showEditMode(false);
        resetForm();
    }

    render();
}


deleteAllBtn.onclick = () => {
        tasks = [];
        resetForm();
        showEditMode(false);
        render();
};


filterCategory.onchange = render;
filterStatus.onchange = render;

render();
