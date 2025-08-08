// Wait for the page to load before running JS
document.addEventListener("DOMContentLoaded", loadTasks);

// Get DOM elements
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const clearBtn = document.getElementById("clear-btn");
const taskList = document.getElementById("task-list");

// Event listeners
addBtn.addEventListener("click", addTask);
taskList.addEventListener("click", handleTaskAction);
clearBtn.addEventListener("click", clearAllTasks);

// Function to add a task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }
  
  const task = { text: taskText, completed: false };
  addTaskToDOM(task);
  saveTask(task);
  
  taskInput.value = "";
}

// Create task in the UI
function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span class="${task.completed ? 'completed' : ''}">${task.text}</span>
    <button class="delete-btn">Delete</button>
  `;
  taskList.appendChild(li);
}

// Handle task actions (mark complete or delete)
function handleTaskAction(e) {
  if (e.target.tagName === "SPAN") {
    e.target.classList.toggle("completed");
    updateLocalStorage();
  } else if (e.target.classList.contains("delete-btn")) {
    const li = e.target.parentElement;
    li.classList.add("fade-out");
    setTimeout(() => {
      li.remove();
      updateLocalStorage();
    }, 300);
  }
}

// Save new task to local storage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update local storage
function updateLocalStorage() {
  const tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.querySelector("span").classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from local storage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(addTaskToDOM);
}

// Clear all tasks
function clearAllTasks() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    taskList.innerHTML = "";
    localStorage.removeItem("tasks");
  }
}
// CSS for fade-out effect