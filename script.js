const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");
let tasks = [];
let currentFilter = "all";
function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {

        id: Date.now(),

        text: taskText,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();

}
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = [];

    if (currentFilter === "active") {

        filteredTasks = tasks.filter(task => !task.completed);

    } else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    } else {

        filteredTasks = tasks;

    }

    if (filteredTasks.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";

        emptyMessage.textContent = "No tasks available.";

        taskList.appendChild(emptyMessage);

        return;

    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = task.id;

        li.innerHTML = `

            <div class="task-left">

                <input
                    type="checkbox"
                    class="complete-task"
                    ${task.completed ? "checked" : ""}>

                <span class="task-text">
                    ${task.text}
                </span>

            </div>

            <div class="task-actions">

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

}
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        displayTasks();

    });

});
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        addTask();

    }

});
loadTasks();

displayTasks();
taskList.addEventListener("click", function (event) {

    const taskItem = event.target.closest(".task-item");

    if (!taskItem) {
        return;
    }

    const taskId = Number(taskItem.dataset.id);
    if (event.target.classList.contains("delete-btn")) {

        deleteTask(taskId);

    }
    if (event.target.classList.contains("edit-btn")) {

        editTask(taskItem, taskId);

    }
    if (event.target.classList.contains("save-btn")) {

        saveEditedTask(taskItem, taskId);

    }

});
taskList.addEventListener("change", function (event) {

    if (!event.target.classList.contains("complete-task")) {
        return;
    }

    const taskItem = event.target.closest(".task-item");

    const taskId = Number(taskItem.dataset.id);

    const task = tasks.find(item => item.id === taskId);

    if (!task) {
        return;
    }

    task.completed = event.target.checked;

    saveTasks();

    displayTasks();

});
function deleteTask(taskId) {

    tasks = tasks.filter(task => task.id !== taskId);

    saveTasks();

    displayTasks();

}
function editTask(taskItem, taskId) {

    const task = tasks.find(item => item.id === taskId);

    if (!task) {
        return;
    }

    taskItem.innerHTML = `

        <div class="task-left">

            <input
                type="text"
                class="edit-input"
                value="${task.text}">

        </div>

        <div class="task-actions">

            <button class="save-btn">
                Save
            </button>

        </div>

    `;

}
function saveEditedTask(taskItem, taskId) {

    const input = taskItem.querySelector(".edit-input");

    const newText = input.value.trim();

    if (newText === "") {

        alert("Task cannot be empty.");

        return;

    }

    const task = tasks.find(item => item.id === taskId);

    if (!task) {
        return;
    }

    task.text = newText;

    saveTasks();

    displayTasks();

}