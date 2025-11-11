const sectionsContainer = document.getElementById("sectionsContainer");
const addSectionBtn = document.getElementById("addSectionBtn");
const themeToggle = document.getElementById("themeToggle");

// ========================= THEME TOGGLE =========================
function initTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") document.body.classList.add("light");
    themeToggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const current = document.body.classList.contains("light") ? "light" : "dark";
    localStorage.setItem("theme", current);
    themeToggle.textContent = current === "light" ? "☀️" : "🌙";
});

initTheme();

// ========================= DATA HANDLING =========================
let data = JSON.parse(localStorage.getItem("taskData")) || [];

function saveData() {
    localStorage.setItem("taskData", JSON.stringify(data));
}

function renderSections() {
    sectionsContainer.innerHTML = "";
    data.forEach((section, sIndex) => {
        const sectionDiv = document.createElement("div");
        sectionDiv.className = "section";

        sectionDiv.innerHTML = `
      <div class="section-header">
        <span class="section-title">${section.title}</span>
        <button class="delete-section-btn" onclick="deleteSection(${sIndex})">✖ Delete Section</button>
      </div>
      <div class="tasks-row" id="tasks-${sIndex}"></div>
    `;
        sectionsContainer.appendChild(sectionDiv);

        const taskRow = sectionDiv.querySelector(".tasks-row");
        section.tasks.forEach((task, tIndex) => {
            const card = document.createElement("div");
            card.className = "task-card";
            card.innerHTML = `
        <h3>${task.title}</h3>
        ${task.description ? `<p>${task.description}</p>` : ""}
        ${task.due ? `<div class='task-due'>Due: ${task.due}</div>` : ""}
        <div class="status-buttons">
          <button class="status-btn ${task.status === 'To Do' ? 'active todo' : ''}" onclick="setStatus(${sIndex}, ${tIndex}, 'To Do')">To Do</button>
          <button class="status-btn ${task.status === 'In Progress' ? 'active progress' : ''}" onclick="setStatus(${sIndex}, ${tIndex}, 'In Progress')">In Progress</button>
          <button class="status-btn ${task.status === 'Done' ? 'active done' : ''}" onclick="setStatus(${sIndex}, ${tIndex}, 'Done')">Done</button>
        </div>
        <div class="task-actions">
          <button onclick="editTask(${sIndex}, ${tIndex})">Edit</button>
          <button onclick="deleteTask(${sIndex}, ${tIndex})">Delete</button>
        </div>
      `;
            taskRow.appendChild(card);
        });

        const addCard = document.createElement("div");
        addCard.className = "add-task-card";
        addCard.textContent = "+ Add New Task";
        addCard.onclick = () => addTask(sIndex);
        taskRow.appendChild(addCard);
    });
}

function addSection() {
    const name = prompt("Enter section title:");
    if (!name) return;
    data.push({ title: name, tasks: [] });
    saveData();
    renderSections();
}

function deleteSection(i) {
    if (confirm("Delete this section and all its tasks?")) {
        data.splice(i, 1);
        saveData();
        renderSections();
    }
}

function addTask(sectionIndex) {
    const title = prompt("Task title:");
    if (!title) return;
    const description = prompt("Task description (optional):");
    const due = prompt("Due date (YYYY-MM-DD, optional):");

    data[sectionIndex].tasks.push({
        title,
        description,
        due,
        status: "To Do",
    });
    saveData();
    renderSections();
}

function editTask(s, t) {
    const task = data[s].tasks[t];
    const newTitle = prompt("Edit title:", task.title);
    if (!newTitle) return;
    const newDesc = prompt("Edit description:", task.description || "");
    const newDue = prompt("Edit due date:", task.due || "");
    data[s].tasks[t] = { ...task, title: newTitle, description: newDesc, due: newDue };
    saveData();
    renderSections();
}

function deleteTask(s, t) {
    if (confirm("Delete this task?")) {
        data[s].tasks.splice(t, 1);
        saveData();
        renderSections();
    }
}

function setStatus(s, t, status) {
    data[s].tasks[t].status = status;
    saveData();
    renderSections();
}

addSectionBtn.addEventListener("click", addSection);
renderSections();
