

let count = 0;

function updateCounter() {

    let counter = document.getElementById("counter");

    counter.innerText = count;

    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }

}

function increment() {

    count++;

    updateCounter();

}

function decrement() {

    count--;

    updateCounter();

}

function reset() {

    count = 0;

    updateCounter();

}




function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    // Prevent empty task

    if (task === "") {

        alert("Please enter a task!");

        return;

    }

   

    let li = document.createElement("li");

    

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    

    let span = document.createElement("span");

    span.innerText = task;

   
    checkbox.addEventListener("change", function() {

        span.classList.toggle("completed", checkbox.checked);

        updateStats();

    });

   

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function() {

        li.remove();

        updateStats();

    };

   

    li.appendChild(checkbox);

    li.appendChild(span);

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateStats();

}




function updateStats() {

    let tasks = document.querySelectorAll("#taskList li");

    let completed = document.querySelectorAll(
        "#taskList input[type='checkbox']:checked"
    );

    document.getElementById("total").innerText = tasks.length;

    document.getElementById("completedCount").innerText =
        completed.length;

}
