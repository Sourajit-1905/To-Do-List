const container = document.querySelector(".app-body");
const addBtn = document.getElementById("add-btn");
const inputField = document.getElementById("inp-field");

/**
 * Saves the current list of tasks to LocalStorage
 */
function saveTasks() {
    const tasks = [];
    document.querySelectorAll(".list-remain").forEach(task => {
        tasks.push({
            text: task.querySelector(".task-text").textContent,
            completed: task.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/**
 * Loads tasks from LocalStorage on startup
 */
function loadTasks() {
    const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
    saved.forEach(t => addTask(t.text, t.completed, false));
}

/**
 * Core function to create and inject a task into the DOM
 */
function addTask(text, completed = false, shouldSave = true) {
    const taskDiv = document.createElement("div");
    taskDiv.className = "list-remain";

    const uncheckIcon = document.createElement("i");
    uncheckIcon.className = "fa-regular fa-circle uncheck fa-xl";

    const checkIcon = document.createElement("i");
    checkIcon.className = "fa-solid fa-circle-check check fa-xl";

    const taskText = document.createElement("div");
    taskText.className = "task-text";
    taskText.textContent = text;

    const deleteIcon = document.createElement("i");
    deleteIcon.className = "fa-solid fa-trash-can delete fa-xl";

    // Apply initial completed state
    if (completed) {
        checkIcon.style.display = "inline-block";
        uncheckIcon.style.display = "none";
        taskDiv.classList.add("completed");
    } else {
        checkIcon.style.display = "none";
        uncheckIcon.style.display = "inline-block";
    }

    // Assemble the task element
    taskDiv.appendChild(uncheckIcon);
    taskDiv.appendChild(checkIcon);
    taskDiv.appendChild(taskText);
    taskDiv.appendChild(deleteIcon);

    container.appendChild(taskDiv);

    // DELETE EVENT WITH ANIMATION
    deleteIcon.addEventListener("click", () => {
        // 1. Add the CSS class that triggers the slide/fade
        taskDiv.classList.add("fall-out");

        // 2. Wait for the transition to finish (500ms) before removing
        setTimeout(() => {
            taskDiv.remove();
            saveTasks();
        }, 500);
    });

    if (shouldSave) saveTasks();

    // Reset and focus input
    inputField.value = "";
    inputField.focus();
}

/**
 * Event Listeners for Adding Tasks
 */
addBtn.addEventListener("click", () => {
    const value = inputField.value.trim();
    if (value) addTask(value);
});

inputField.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const value = inputField.value.trim();
        if (value) addTask(value);
    }
});

/**
 * Theme Initialization 
 * (Ensures dark mode is applied before the user sees the page)
 */
function initTheme() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        // Update toggle icon if it exists in the DOM
        const icon = document.querySelector("#theme-toggle i");
        if (icon) icon.classList.replace("fa-moon", "fa-sun");
    }
}

// Startup
initTheme();
loadTasks();