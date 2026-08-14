// Get elements from HTML
const taskInput = document.querySelector("#taskInput");
const addTaskButton = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#empty-state");

const totalTasks = document.querySelector("#totalTasks");
const completedTasks = document.querySelector("#completedTasks");
const remainingTasks = document.querySelector("#remainingTasks");

const taskFilter = document.querySelector("#taskFilter");

// Store our tasks in localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task
function addTask() {
    const taskText = taskInput.value.trim();

    // Don't accept empty task
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);
    saveTasks();

    taskInput.value = "";

    renderTasks();
}


// Display tasks in the list
function renderTasks() {
    taskList.innerHTML = "";

    const filterValue = taskFilter.value;

    let filteredTasks = tasks;

    if (filterValue === "completed") {
        filteredTasks = tasks.filter(task => task.completed);

    } else if (filterValue === "remaining") {
        filteredTasks = tasks.filter(task => !task.completed);
    }


    // Show empty state if no tasks
    if (filteredTasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }


    // Create a list item for each task
    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.classList.add("task-item");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-content">

                <input 
                    type="checkbox" 
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})"
                >

                <span>${task.text}</span>

            </div>
            <div class="task-actions">
                <button onclick="editTask(${task.id})">
                   Edit
                </button>
                <button onclick="deleteTask(${task.id})">
                    🗑️
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateStatistics();
}


// Mark task as completed
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;
    });
    saveTasks();
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(task => task.id === id);

    const updatedText = prompt("Edit your task:", task.text);

    // User pressed Cancel or entered only spaces
    if (updatedText === null || updatedText.trim() === "") {
        return;
    }

    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                text: updatedText.trim()
            };
        }

        return task;
    });

    saveTasks(); // Keep this if you added localStorage
    renderTasks();
}


// Delete a task
function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    }
}


// Update statistics
function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const remaining = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    remainingTasks.textContent = remaining;
}


// Add task when button is clicked
addTaskButton.addEventListener("click", addTask);


// Add task when Enter is pressed
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// Change task filter
taskFilter.addEventListener("change", renderTasks);


// Initial render
renderTasks();