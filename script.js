const taskInput = document.getElementById("taskInput");

const addTaskButton = document.getElementById("addTaskButton");

const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");

const clearCompletedButton = document.getElementById("clearCompletedButton");

const allFilterButton = document.getElementById("allFilterButton");

const activeFilterButton = document.getElementById("activeFilterButton");

const completedFilterButton = document.getElementById("completedFilterButton");

let tasks = [];
const savedTasks = localStorage.getItem("tasks");

let currentFilter = "all";

if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
}

tasks.forEach(function(task) {
    renderTask(task);
});

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskCount() {
    const remainingTasks = tasks.filter(function(task) {
        return task.completed === false;
    });

    if (remainingTasks.length === 1) {
        taskCount.textContent = `${remainingTasks.length} task remaining`;
    } else {
        taskCount.textContent = `${remainingTasks.length} tasks remaining`;
    }
    
}

updateTaskCount();

function renderTask(task) {
    const newTask = document.createElement("li");
    newTask.classList.add("task-item");

    const taskTextSpan = document.createElement("span");
    taskTextSpan.classList.add("task-text");
    taskTextSpan.textContent = task.text;

    if (task.completed) {
        taskTextSpan.classList.add("completed");
    }

    const completeCheckbox = document.createElement("input");
    completeCheckbox.type = "checkbox";
    completeCheckbox.checked = task.completed;


    completeCheckbox.addEventListener("change", function() {
            
        if (completeCheckbox.checked) {
            task.completed = true;
            taskTextSpan.classList.add("completed");        
        } else {
            task.completed = false;
            taskTextSpan.classList.remove("completed");
        }

        saveTasks();
        updateTaskCount();
        applyCurrentFilter();    
    });
        
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        const taskIndex = tasks.indexOf(task);
        tasks.splice(taskIndex, 1);
        newTask.remove();

        saveTasks();
        updateTaskCount();
    });
        

    newTask.appendChild(completeCheckbox);
    newTask.appendChild(taskTextSpan);
    newTask.appendChild(deleteButton);
    taskList.appendChild(newTask);
}


function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
         
        taskInput.value = "";

        const task = {
            text: taskText,
            completed: false
        };

        tasks.push(task);
        saveTasks();
        applyCurrentFilter();   
        updateTaskCount();
    }
}

addTaskButton.addEventListener("click", function() {
    addTask();
});

taskInput.addEventListener("keydown", function(event) {
   
    if (event.key === "Enter") {
        addTask();
    }
});

clearCompletedButton.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return task.completed === false;
    });

    saveTasks();
    
    applyCurrentFilter();

    updateTaskCount();
});

function renderTaskList(tasksToRender) {

    taskList.innerHTML = "";

    tasksToRender.forEach(function(task) {
        renderTask(task);
    });

}

activeFilterButton.addEventListener("click", function() {
    currentFilter = "active";

   applyCurrentFilter();  

   activeFilterButton.classList.add("selected");
   allFilterButton.classList.remove("selected");
   completedFilterButton.classList.remove("selected");

});

completedFilterButton.addEventListener("click", function() {
    currentFilter = "completed";

    applyCurrentFilter();

    completedFilterButton.classList.add("selected");
    allFilterButton.classList.remove("selected");
    activeFilterButton.classList.remove("selected");

});

allFilterButton.addEventListener("click", function() {
    currentFilter = "all";
    
    applyCurrentFilter();

    allFilterButton.classList.add("selected");
    activeFilterButton.classList.remove("selected");
    completedFilterButton.classList.remove("selected");

});

function applyCurrentFilter() {

    if (currentFilter === "active") {
        const activeTasks = tasks.filter(function(task) {
            return task.completed === false;
        });

        renderTaskList(activeTasks);
    }
    else if ( currentFilter === "completed") {
        const completedTasks = tasks.filter(function(task) {
            return task.completed === true;
        });

        renderTaskList(completedTasks);
    }
    else {
        renderTaskList(tasks);
    }
}