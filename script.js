const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        taskList.innerHTML = savedTasks;

        document.querySelectorAll("li").forEach(addEvents);
    }
}

function addEvents(li) {

    const editBtn = li.querySelector(".edit");
    const doneBtn = li.querySelector(".done");
    const deleteBtn = li.querySelector(".delete");
    const taskText = li.querySelector("span");

    editBtn.addEventListener("click", function () {

        const newTask = prompt(
            "Edit Task",
            taskText.textContent
        );

        if (newTask) {
            taskText.textContent = newTask;
            saveTasks();
        }
    });

    doneBtn.addEventListener("click", function () {
        taskText.style.textDecoration = "line-through";
        saveTasks();
    });

    deleteBtn.addEventListener("click", function () {
        li.remove();
        saveTasks();
    });
}

addBtn.addEventListener("click", function () {

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = taskInput.value;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Done";
    completeBtn.className = "done";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    li.appendChild(taskText);
    li.appendChild(editBtn);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    addEvents(li);

    saveTasks();

    taskInput.value = "";
});

loadTasks();
const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

allBtn.addEventListener("click", function () {

    document.querySelectorAll("li").forEach(function (task) {
        task.style.display = "block";
    });

});

activeBtn.addEventListener("click", function () {

    document.querySelectorAll("li").forEach(function (task) {

        const span = task.querySelector("span");

        if (span.style.textDecoration === "line-through") {
            task.style.display = "none";
        } else {
            task.style.display = "block";
        }

    });

});

completedBtn.addEventListener("click", function () {

    document.querySelectorAll("li").forEach(function (task) {

        const span = task.querySelector("span");

        if (span.style.textDecoration === "line-through") {
            task.style.display = "block";
        } else {
            task.style.display = "none";
        }

    });

});