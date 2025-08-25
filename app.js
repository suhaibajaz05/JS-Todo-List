
let tasks = ["Apple", "Banana", "Orange", "Mango"];
let todoList = document.getElementById("todoList");
let taskInput = document.getElementById("taskInput");

function renderList() {
    let liList = "";
    for (let i = 0; i < tasks.length; i++) {
        liList += `<li>${tasks[i]}
                <button onclick="editTask(${i})" id="editbtn">Edit</button>
                <button onclick="removeTask(${i})" id="rembtn">Remove</button>
                </li>`;
    }
    todoList.innerHTML = liList;
}

function addTask() {
    let newTask = taskInput.value;
    if (newTask !== "") {
        tasks.push(newTask);
        taskInput.value = "";
        renderList();
    } else {
        alert("Please enter a task!");
    }
}

function removeTask(index) {
    tasks.splice(index, 1)
    renderList();
}

function editTask(index) {
    let updatedTask = prompt("Edit:", tasks[index]);
    if (updatedTask !== "") {
        tasks[index] = updatedTask
        renderList();
    }
}

renderList();