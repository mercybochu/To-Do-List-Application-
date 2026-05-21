const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save to LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="task-buttons">
        <button class="complete-btn" data-id="${task.id}">✓</button>
        <button class="edit-btn" data-id="${task.id}">Edit</button>
        <button class="delete-btn" data-id="${task.id}">X</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Add Task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();

  if (text === "") return;

  const newTask = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskInput.value = "";
});

// Event Delegation
taskList.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);

  // Complete Task
  if (e.target.classList.contains("complete-btn")) {
    tasks = tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );
  }

  // Delete Task
  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter(task => task.id !== id);
  }

  // Edit Task
  if (e.target.classList.contains("edit-btn")) {
    const updatedText = prompt("Edit your task");

    tasks = tasks.map(task =>
      task.id === id
        ? { ...task, text: updatedText || task.text }
        : task
    );
  }

  saveTasks();
  renderTasks();
});

// Filter Tasks
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {

    filterBtns.forEach(b => b.classList.remove("active"));

    btn.classList.add("active");

    currentFilter = btn.dataset.filter;

    renderTasks();
  });
});

// Initial Render
renderTasks();