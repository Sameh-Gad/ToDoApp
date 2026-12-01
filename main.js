// Elements Selection
const input = document.querySelector(".add-task input");
const addBtn = document.querySelector(".add-task .plus");
const tasksContainer = document.querySelector(".tasks-content");
const tasksCount = document.querySelector(".tasks-count span");
const tasksCompleted = document.querySelector(".tasks-completed span");
const finishAllBtn = document.querySelector(".finish-all");
const deleteAllBtn = document.querySelector(".delete-all");

// Focus on input when page loads
window.addEventListener("load", () => input.focus());

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

// Add Task Function
function addTask() {
  const value = input.value.trim();
  
  if (!value) {
    return Swal.fire({
      title: "Oops!",
      text: "You must enter a task!",
      icon: "warning",
      confirmButtonColor: "#009688"
    });
  }
  
  if (tasks.some(t => t.text === value)) {
    return Swal.fire({
      title: "Duplicate!",
      text: "This task already exists!",
      icon: "info",
      confirmButtonColor: "#009688"
    });
  }

  tasks.push({ text: value, completed: false });
  saveAndRender();
  input.value = "";
  input.focus();
  
}

// Add task on button click
addBtn.addEventListener("click", addTask);

// Add task on Enter key press
input.addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

// Handle Delete and Toggle Completed
tasksContainer.addEventListener("click", e => {
  // Delete Task
  if (e.target.classList.contains("delete")) {
    const text = e.target.parentElement.dataset.text;
    
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this task?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#E91E63",
      cancelButtonColor: "#999",
      confirmButtonText: "Yes, delete it!"
    }).then(result => {
      if (result.isConfirmed) {
        tasks = tasks.filter(t => t.text !== text);
        saveAndRender();
      }
    });

    e.stopPropagation();
    return;
  }

  // Toggle Completed
  if (e.target.classList.contains("task-box")) {
    const text = e.target.dataset.text;
    const task = tasks.find(t => t.text === text);
    task.completed = !task.completed;
    saveAndRender();
  }
});

// Escape user text before it is inserted as HTML
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML.split('"').join("&quot;");
}

// Render Tasks Function
function renderTasks() {
  if (tasks.length === 0) {
    tasksContainer.innerHTML = `<span class="no-tasks-message">No Tasks To Show</span>`;
  } else {
    let html = "";
    tasks.forEach(t => {
      html += `
        <span class="task-box ${t.completed ? "finished" : ""}" data-text="${escapeHtml(t.text)}">
          ${escapeHtml(t.text)}
          <span class="delete">Delete</span>
        </span>
      `;
    });
    tasksContainer.innerHTML = html;
  }
  calculateTasks();
}

// Calculate Tasks Statistics
function calculateTasks() {
  tasksCount.textContent = tasks.length;
  tasksCompleted.textContent = tasks.filter(t => t.completed).length;
}

// Save to localStorage and Render
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Finish All Tasks
finishAllBtn.addEventListener("click", () => {
  if (tasks.length === 0) {
    return Swal.fire({
      title: "No Tasks!",
      text: "There are no tasks to complete",
      icon: "info",
      confirmButtonColor: "#009688"
    });
  }
  
  Swal.fire({
    title: "Finish All?",
    text: "Mark all tasks as completed?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#03A9F4",
    cancelButtonColor: "#999",
    confirmButtonText: "Yes, finish all!"
  }).then(result => {
    if (result.isConfirmed) {
      tasks = tasks.map(t => ({ ...t, completed: true }));
      saveAndRender();
      
      Swal.fire({
        title: "Done!",
        text: "All tasks completed",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
});

// Delete All Tasks
deleteAllBtn.addEventListener("click", () => {
  if (tasks.length === 0) {
    return Swal.fire({
      title: "No Tasks!",
      text: "There are no tasks to delete",
      icon: "info",
      confirmButtonColor: "#009688"
    });
  }
  
  Swal.fire({
    title: "Are you sure?",
    text: "This will delete all tasks permanently!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#E91E63",
    cancelButtonColor: "#999",
    confirmButtonText: "Yes, delete all!"
  }).then(result => {
    if (result.isConfirmed) {
      tasks = [];
      saveAndRender();
      
      Swal.fire({
        title: "Deleted!",
        text: "All tasks have been deleted",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
});
