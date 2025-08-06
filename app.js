const input = document.getElementById("inputTask");
const button = document.getElementById("createTask");
const taskArea = document.getElementById("taskArea");

button.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  const task = document.createElement("div");
  task.classList.add("task");

  const label = document.createElement("span");
  label.textContent = text;
  label.addEventListener("click", () => {
    label.classList.toggle("completed");
  });

  const remove = document.createElement("button");
  remove.textContent = "Remove";
  remove.addEventListener("click", () => {
    task.remove();
  });

  task.appendChild(label);
  task.appendChild(remove);
  taskArea.appendChild(task);

  input.value = "";
});