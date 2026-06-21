document.addEventListener("DOMContentLoaded", () => {

console.log("SCRIPT LOADED");

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if(currentFilter === "active") return !task.completed;
        if(currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "task completed" : "task";

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <button class="toggle" data-id="${task.id}">
                    ${task.completed ? "Undo" : "Done"}
                </button>
                <button class="edit" data-id="${task.id}">Edit</button>
                <button class="delete" data-id="${task.id}">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}


// ADD
addBtn.addEventListener("click", () => {
    console.log("ADD CLICKED");

    const text = taskInput.value.trim();
    if(!text) return;

    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });

    saveTasks();
    renderTasks();
    taskInput.value = "";
});


// TASK ACTIONS
taskList.addEventListener("click", (e) => {

    const id = Number(e.target.dataset.id);

    if(e.target.classList.contains("delete")){
        tasks = tasks.filter(t => t.id !== id);
    }

    else if(e.target.classList.contains("toggle")){
        tasks = tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
    }

    else if(e.target.classList.contains("edit")){
        const task = tasks.find(t => t.id === id);

        let newText = prompt("Edit Task", task.text);

        if(newText && newText.trim()){
            task.text = newText.trim();
        }
    }

    saveTasks();
    renderTasks();
});


// FILTERS
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        console.log("FILTER CLICK:", btn.dataset.filter);

        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});


// INIT
renderTasks();

});