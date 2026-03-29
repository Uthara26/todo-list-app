
// Load tasks when page opens
window.onload = function () {
    loadTasks();
};

// Add Task
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value.trim();

    if (task === "") return;

    let li = document.createElement("li");

    // Checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Task text
    let span = document.createElement("span");
    span.textContent = task;

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Checkbox functionality (mark completed)
    checkbox.onchange = function () {
        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
        } else {
            span.style.textDecoration = "none";
        }
        saveTasks();
    };

    // Delete functionality
    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

    saveTasks();
}

// Clear all tasks
function clearTask() {
    document.getElementById("taskList").innerHTML = "";
    saveTasks();
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
}

// Load tasks from localStorage
function loadTasks() {
    let saved = localStorage.getItem("tasks");
    if (saved) {
        document.getElementById("taskList").innerHTML = saved;

        // Reattach events after loading
        let listItems = document.querySelectorAll("#taskList li");

        listItems.forEach(li => {
            let checkbox = li.querySelector("input[type='checkbox']");
            let span = li.querySelector("span");
            let deleteBtn = li.querySelector("button");

            // Restore checkbox behavior
            checkbox.onchange = function () {
                if (checkbox.checked) {
                    span.style.textDecoration = "line-through";
                } else {
                    span.style.textDecoration = "none";
                }
                saveTasks();
            };

            // Restore delete button
            deleteBtn.onclick = function () {
                li.remove();
                saveTasks();
            };
        });
    }
}

// Press Enter to add task
document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});
