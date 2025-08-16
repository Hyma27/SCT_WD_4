function addTask() {
    let taskEnter = document.getElementById("taskEnter").value.trim();
    let taskDateTime = document.getElementById("taskDateTime").value;

    if (taskEnter === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent =`${taskEnter} ${taskDateTime ? "(" + taskDateTime + ")" : ""}`;
    li.appendChild(span);

    let buttonDiv = document.createElement("div");
    buttonDiv.classList.add("task-buttons");

    let completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.style.background = "#007bff";
    completeBtn.onclick = () => span.classList.toggle("completed");

    let editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.style.background = "#ffc107";
    editBtn.onclick = () => {
        let newText = prompt("Edit task:", taskEnter);
        if (newText) {
            taskText = newText;
            span.textContent =` ${newText} ${taskDateTime ? "(" + taskDateTime + ")" : ""}`;
        }
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.style.background = "#dc3545";
    deleteBtn.onclick = () => li.remove();

    buttonDiv.appendChild(completeBtn);
    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);
    li.appendChild(buttonDiv);

    document.getElementById("tasklist").appendChild(li);

    document.getElementById("taskEnter").value = "";
    document.getElementById("taskDateTime").value = "";
}