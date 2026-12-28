const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filters = document.querySelectorAll(".filter");

const STORAGE_KEY = "lab11_tasks_v2";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = "all";

const persistTasks = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

function renderTasks() {
  taskList.innerHTML = "";
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  visibleTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      persistTasks();
      renderTasks();
    });

    const label = document.createElement("span");
    label.textContent = task.text;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Delete";
    removeBtn.className = "delete-btn";
    removeBtn.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      persistTasks();
      renderTasks();
    });

    li.append(checkbox, label, removeBtn);
    taskList.appendChild(li);
  });

  const remaining = tasks.filter((t) => !t.completed).length;
  taskCount.textContent = `${remaining} task${remaining === 1 ? "" : "s"} remaining`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text, completed: false });
  persistTasks();
  renderTasks();
  input.value = "";
  input.focus();
});

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderTasks();
  });
});

renderTasks();
