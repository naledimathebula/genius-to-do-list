// Select Elements
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDateInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("all");
const activeBtn = document.getElementById("active");
const completedBtn = document.getElementById("selected");

// Get tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add Task Event
addTaskButton.addEventListener("click", addTask);

// Press Enter to Add Task
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Add Task Function
function addTask() {
  const text = taskInput.value.trim();
  const dueDate = dueDateInput.value;

  if (text === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: Date.now(),
    text,
    dueDate,
    completed: false,
  };

  tasks.push(task);

  saveTasks();
  renderTasks();

  taskInput.value = "";
  dueDateInput.value = "";
}

// Render Tasks
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (filter === "active") {
    filteredTasks = tasks.filter(task => !task.completed);
  }

  if (filter === "completed") {
    filteredTasks = tasks.filter(task => task.completed);
  }

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.classList.add("task-item");

    li.innerHTML = `
      <span class="task-text ${task.completed ? "completed" : ""}">
        ${task.text}
        ${task.dueDate ? `(Due: ${task.dueDate})` : ""}
      </span>

      <div>
        <button class="complete-btn">✔</button>
        <button class="delete-btn">X</button>
      </div>
    `;

    // Complete Task
    li.querySelector(".complete-btn").addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks(filter);
    });

    // Delete Task
    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks(filter);
    });

    taskList.appendChild(li);
  });
}

// Save Tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Filter Buttons
allBtn.addEventListener("click", () => renderTasks("all"));

activeBtn.addEventListener("click", () => renderTasks("active"));

completedBtn.addEventListener("click", () => renderTasks("completed"));

// Initial Render
renderTasks();