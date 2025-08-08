
let taskList = [];

function validateForm() {
    const taskInput = document.getElementById('task-input').value.trim();
    const dateInput = document.getElementById('date-input').value.trim();


    // Check if both fields are filled
    if (taskInput === "" || dateInput === "") {
        alert("Please fill in both fields.");
    }else {
        addTask(taskInput, dateInput);
        document.getElementById('task-input').value = '';
        document.getElementById('date-input').value = '';
    }   
}

function addTask(task, date) {

    // Check if the task already exists in the list
    const taskItem = {

        task: task,
        date: date
    }

    // Nambahin to-do list ke array

    taskList.push(taskItem);

    //Nampilin to-do list ke halaman
    displayTasks();

}   

function displayTasks() {
    const taskListElement = document.getElementById('task-list');
    taskListElement.innerHTML = ''; // Clear the current list

    taskList.forEach((item, index) => {
        taskListElement.innerHTML += ` <div class="text-gray-700 text-xl">${item.task} - ${item.date}</div>
        `;
    });
}

function clearTasks() {
    taskList = []; // Clear the task list array
    displayTasks(); // Update the displayed list
}

function deleteTask(index) {
    if (index > -1 && index < taskList.length) {
        taskList.splice(index, 1); // Remove the task at the specified index
        displayTasks(); // Update the displayed list
    } else {
    }
}