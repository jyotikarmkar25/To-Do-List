let input = document.getElementById("taskInput");

input.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

function addTask(){

    let task = input.value;

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
    <span onclick="toggleTask(this)">${task}</span>
    <button onclick="deleteTask(this)">❌</button>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function deleteTask(button){
    button.parentElement.remove();
}

function toggleTask(task){
    task.classList.toggle("completed");
}