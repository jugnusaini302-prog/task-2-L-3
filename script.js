const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const date = new Date();
  const formattedDate = date.toLocaleDateString();

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = taskText;

  const dateSpan = document.createElement("span");
  dateSpan.classList.add("date");
  dateSpan.textContent = `(${formattedDate})`;

  const buttonsDiv = document.createElement("div");
  buttonsDiv.classList.add("buttons");

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.classList.add("complete-btn");
  completeBtn.addEventListener("click", () => moveToCompleted(li));

  const editBtn = document.createElement("button");
  editBtn.textContent = "✎";
  editBtn.classList.add("edit-btn");
  editBtn.addEventListener("click", () => editTask(span));

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => li.remove());

  buttonsDiv.append(completeBtn, editBtn, deleteBtn);
  li.append(span, dateSpan, buttonsDiv);
  pendingList.appendChild(li);

  taskInput.value = "";
}

function moveToCompleted(taskItem) {
  taskItem.classList.add("completed");
  const completeBtn = taskItem.querySelector(".complete-btn");
  completeBtn.remove(); // no need to complete again
  completedList.appendChild(taskItem);
}

function editTask(span) {
  const newText = prompt("Edit your task:", span.textContent);
  if (newText !== null && newText.trim() !== "") {
    span.textContent = newText.trim();
  }
}
