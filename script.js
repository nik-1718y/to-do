let input = document.querySelector(".input");
let submitBtn = document.querySelector(".submit-btn");
let allTask = document.querySelector(".all-tasks");

function addtask() {
  if (input.value !== "") {
    let li = document.createElement("li");
    li.textContent = input.value;
    input.value = "";

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      li.remove();
    });

    // Complete button
    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.addEventListener("click", () => {
      li.classList.toggle("extra");
    });

    // Edit button
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      let newText = prompt("Edit your task:", li.firstChild.textContent);
      if (newText !== null && newText.trim() !== "") {
        li.firstChild.textContent = newText;
      }
    });

    // Append buttons
    li.appendChild(deleteBtn);
    li.appendChild(completeBtn);
    li.appendChild(editBtn);

    allTask.appendChild(li);
  }
}

submitBtn.addEventListener("click", addtask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addtask();
  }
});
