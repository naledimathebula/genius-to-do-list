// Select Elements
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDateInput");
//I Added priority input//
const priorityInput = document.getElementById("priorityInput");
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
  //I Added priority value//
  const priority = priorityInput.value;
  if (text === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: Date.now(),
    text,
    dueDate,
    //I Added priority to task object//
    priority,
    completed: false,
  };

  tasks.push(task);

  saveTasks();
  renderTasks();

  taskInput.value = "";
  dueDateInput.value = "";
  //I Added and set Reset priority to default value//
  priorityInput.value = "Low";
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

    //I Updated the innerHTML to include due date and priority//
    li.innerHTML = `
  <span class="task-text ${task.completed ? "completed" : ""}">
    ${task.text}
    ${task.dueDate ? `(Due: ${task.dueDate})` : ""}
    <br>
    <span class="${task.priority.toLowerCase()}-priority">
      Priority: ${task.priority}
    </span>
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